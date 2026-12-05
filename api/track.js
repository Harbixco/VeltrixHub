// Vercel Serverless Function: Email & WhatsApp Preview Tracking Engine
import { MongoClient, ObjectId } from "mongodb";
import { cleanEmail, formatNigerianWhatsApp, normalizeLead } from "./_outreachCore.js";

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://agbajeabiodunkay_db_user:8sh9sZDp89t6sBkU@veltrix-leads.plfrnll.mongodb.net/veltrix_leads?retryWrites=true&w=majority";

const DB_NAME = "veltrix_leads";
const COLLECTION_NAME = "email_tracking";
const LEADS_COLLECTION = "leads";

// 1x1 transparent GIF buffer
const PIXEL_BUFFER = Buffer.from(
  "R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  "base64"
);

// Cached database connection for serverless execution
let cachedClient = null;

async function getDb() {
  if (!cachedClient) {
    cachedClient = new MongoClient(MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
    });
    await cachedClient.connect();
  }
  return cachedClient.db(DB_NAME);
}

async function findLeadByRefOrContact(db, { ref, wa, phone, email }) {
  const col = db.collection(LEADS_COLLECTION);
  const cleanRef = String(ref || "").trim();
  if (cleanRef && ObjectId.isValid(cleanRef)) {
    const byId = await col.findOne({ _id: new ObjectId(cleanRef) });
    if (byId) return byId;
  }
  const waInfo = formatNigerianWhatsApp(wa || phone || cleanRef);
  if (waInfo?.waDigits) {
    const byWa = await col.findOne({ whatsapp_digits: waInfo.waDigits });
    if (byWa) return byWa;
  }
  const em = cleanEmail(email || "");
  if (em) {
    const byEm = await col.findOne({ email: em });
    if (byEm) return byEm;
  }
  return null;
}

export default async function handler(req, res) {
  // Enable CORS so the React frontend dashboard and demos can fetch tracking stats
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const { email, biz, action = "open", url, stats, ref, wa, phone, preview, src, ch } = req.query || {};

  // 1. STATS ENDPOINT: Return aggregated open & click analytics for the dashboard
  if (stats === "true" || req.query?.mode === "stats") {
    try {
      const db = await getDb();
      const col = db.collection(COLLECTION_NAME);
      const records = await col
        .find({})
        .sort({ last_activity_at: -1 })
        .limit(150)
        .toArray();

      const emailRecords = records.filter((r) => r.channel !== "whatsapp");
      const totalOpens = emailRecords.reduce((sum, r) => sum + (r.open_count || 0), 0);
      const totalClicks = records.reduce((sum, r) => sum + (r.click_count || 0), 0);
      const uniqueOpened = emailRecords.filter((r) => (r.open_count || 0) > 0).length;
      const uniqueClicked = records.filter((r) => (r.click_count || 0) > 0).length;

      return res.status(200).json({
        success: true,
        summary: {
          total_tracked_leads: records.length,
          unique_opened: uniqueOpened,
          unique_clicked: uniqueClicked,
          total_opens: totalOpens,
          total_clicks: totalClicks,
        },
        records,
      });
    } catch (err) {
      console.error("Error retrieving tracking stats:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  // 1B. DEMO PREVIEW HYDRATION & WHATSAPP VIEW/CLICK TRACKING
  if (action === "preview") {
    try {
      const db = await getDb();
      const leadDoc = await findLeadByRefOrContact(db, { ref, wa, phone, email });
      const norm = leadDoc ? normalizeLead(leadDoc) : null;
      const waInfo = formatNigerianWhatsApp(
        leadDoc?.whatsapp_digits || leadDoc?.whatsapp_number || leadDoc?.phone || wa || phone || ""
      );
      const resolvedEmail = norm?.email || cleanEmail(email || "") || "";
      const resolvedBiz = norm?.business_name || String(biz || "").trim();
      const resolvedCity = norm?.city || "";
      const resolvedPhone = waInfo?.waDigits ? `+${waInfo.waDigits}` : String(leadDoc?.phone || phone || "").trim();
      const isInternalPreview = preview === "1" || preview === "true";
      const alreadyTrackedRedirect = src === "email";

      let tracked = false;
      if (!isInternalPreview && !alreadyTrackedRedirect && (leadDoc || waInfo?.waDigits || resolvedEmail)) {
        const now = new Date();
        const nowIso = now.toISOString();
        const isWaLead = Boolean(ch === "wa" || (leadDoc?.whatsapp_digits && !resolvedEmail) || (!resolvedEmail && waInfo?.waDigits));

        if (leadDoc?._id) {
          const incFields = { demo_view_count: 1 };
          const setFields = { demo_viewed_at: nowIso };
          if (isWaLead) {
            incFields.wa_click_count = 1;
            setFields.last_wa_clicked_at = nowIso;
          }
          await db.collection(LEADS_COLLECTION).updateOne(
            { _id: leadDoc._id },
            { $set: setFields, $inc: incFields }
          );
        }

        const trackKey = resolvedEmail
          ? { email: resolvedEmail }
          : waInfo?.waDigits
            ? { tracking_key: `wa:${waInfo.waDigits}` }
            : null;
        if (trackKey) {
          await db.collection(COLLECTION_NAME).updateOne(
            trackKey,
            {
              $set: {
                ...(resolvedEmail ? { email: resolvedEmail } : {}),
                ...(waInfo?.waDigits ? { whatsapp_digits: waInfo.waDigits, whatsapp_number: waInfo.display } : {}),
                channel: isWaLead ? "whatsapp" : "email",
                business_name: resolvedBiz || "Prospect",
                city: resolvedCity || "Nigeria",
                niche: norm?.niche || "",
                last_clicked_at: now,
                last_activity_at: now,
              },
              $setOnInsert: {
                first_tracked_at: now,
                open_count: 0,
              },
              $inc: { click_count: 1 },
            },
            { upsert: true }
          );
          tracked = true;
        }
      }

      return res.status(200).json({
        success: true,
        found: Boolean(leadDoc),
        tracked,
        biz: resolvedBiz,
        city: resolvedCity,
        phone: resolvedPhone,
        email: resolvedEmail,
        whatsapp_digits: waInfo?.waDigits || "",
        niche: norm?.niche || "",
      });
    } catch (err) {
      console.error("Preview hydration/tracking error:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  // 2. CLICK TRACKING: Record click and redirect to the target URL
  if (action === "click" && url) {
    let targetUrl = decodeURIComponent(url);
    if (!targetUrl.startsWith("http://") && !targetUrl.startsWith("https://")) {
      targetUrl = "https://veltrixhub.ng";
    }
    if (email || wa) {
      try {
        const db = await getDb();
        const col = db.collection(COLLECTION_NAME);
        const now = new Date();
        const waInfo = formatNigerianWhatsApp(wa || "");
        const cleanedEm = cleanEmail(email || "");
        const filter = cleanedEm ? { email: cleanedEm } : { tracking_key: `wa:${waInfo?.waDigits || wa}` };

        await col.updateOne(
          filter,
          {
            $set: {
              ...(cleanedEm ? { email: cleanedEm } : {}),
              ...(waInfo?.waDigits ? { whatsapp_digits: waInfo.waDigits, whatsapp_number: waInfo.display } : {}),
              channel: cleanedEm ? "email" : "whatsapp",
              business_name: biz || "Prospect",
              last_clicked_at: now,
              last_activity_at: now,
              target_url: targetUrl,
            },
            $setOnInsert: {
              first_tracked_at: now,
              open_count: 0,
            },
            $inc: { click_count: 1 },
          },
          { upsert: true }
        );

        if (cleanedEm) {
          await db.collection(LEADS_COLLECTION).updateOne(
            { email: cleanedEm },
            { $set: { demo_viewed_at: now.toISOString() }, $inc: { demo_view_count: 1 } }
          );
        } else if (waInfo?.waDigits) {
          await db.collection(LEADS_COLLECTION).updateOne(
            { whatsapp_digits: waInfo.waDigits },
            {
              $set: { demo_viewed_at: now.toISOString(), last_wa_clicked_at: now.toISOString() },
              $inc: { demo_view_count: 1, wa_click_count: 1 },
            }
          );
        }

        // Prevent double-counting when DemoClientHydrator mounts on the destination page
        try {
          const parsedDest = new URL(targetUrl);
          if (parsedDest.hostname.includes("veltrixhub.ng") && cleanedEm) {
            parsedDest.searchParams.set("src", "email");
            targetUrl = parsedDest.toString();
          }
        } catch {
          // Keep original targetUrl
        }
      } catch (err) {
        console.error("Click tracking error:", err);
      }
    }
    return res.redirect(302, targetUrl);
  }

  // 3. OPEN TRACKING: Record open and serve transparent 1x1 GIF
  if (email) {
    try {
      const db = await getDb();
      const col = db.collection(COLLECTION_NAME);
      const now = new Date();
      const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown";
      const userAgent = req.headers["user-agent"] || "unknown";

      await col.updateOne(
        { email: email.toLowerCase().trim() },
        {
          $set: {
            email: email.toLowerCase().trim(),
            channel: "email",
            business_name: biz || "Prospect",
            last_opened_at: now,
            last_activity_at: now,
            last_ip: ip.split(",")[0].trim(),
            last_user_agent: userAgent,
          },
          $setOnInsert: {
            first_opened_at: now,
            first_tracked_at: now,
            click_count: 0,
          },
          $inc: { open_count: 1 },
        },
        { upsert: true }
      );
    } catch (err) {
      console.error("Open tracking error:", err);
    }
  }

  // Always return the transparent 1x1 pixel with zero-caching headers
  res.setHeader("Content-Type", "image/gif");
  res.setHeader("Content-Length", PIXEL_BUFFER.length);
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  return res.status(200).send(PIXEL_BUFFER);
}
