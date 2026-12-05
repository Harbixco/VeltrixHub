// Vercel Serverless Function & Node Handler: Automated Nigerian Google Places Lead Extraction
import { MongoClient } from "mongodb";
import dns from "dns";
import { promisify } from "util";
import fs from "fs";
import path from "path";
import {
  cleanEmail,
  isSocialOrDirectoryUrl,
  isEnterpriseOrSkipLead,
  auditWebsiteHtml,
  classifyLeadPitchTrack,
  formatNigerianWhatsApp,
  normalizeLead,
  NIGERIAN_STATES,
  EXTRACTION_NICHES,
  NON_NIGERIAN_CITIES,
  isForeignCity,
  isNigerianPlace,
  detectNigerianLocation,
} from "./_outreachCore.js";

const resolveMx = promisify(dns.resolveMx);

async function isDomainDeliverable(email) {
  if (!email || !email.includes("@")) return false;
  const domain = email.split("@")[1].toLowerCase().trim();
  try {
    const mx = await resolveMx(domain).catch(() => null);
    return Boolean(mx && Array.isArray(mx) && mx.length > 0);
  } catch {
    return false;
  }
}

const GOOGLE_PLACES_KEY =
  process.env.GOOGLE_PLACES_API_KEY || "AIzaSyB0pWJjUV6yBFuefNKZtFsh86v6yIEspLo";

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://agbajeabiodunkay_db_user:8sh9sZDp89t6sBkU@veltrix-leads.plfrnll.mongodb.net/veltrix_leads?retryWrites=true&w=majority";

const DB_NAME = "veltrix_leads";
const LEADS_COLLECTION = "leads";
const STATE_COLLECTION = "outreach_state";
const CSV_PATH = path.join(process.cwd(), "outreach", "leads_veltrixhub.csv");

function parseCSVLine(text) {
  const result = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (inQuotes && text[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === "," && !inQuotes) {
      result.push(cur.trim());
      cur = "";
    } else {
      cur += c;
    }
  }
  result.push(cur.trim());
  return result;
}

function getValidDemoUrl(rawUrl, nicheKey) {
  if (rawUrl && typeof rawUrl === "string" && (rawUrl.startsWith("http://") || rawUrl.startsWith("https://"))) {
    return rawUrl.trim();
  }
  const cleanNiche = (nicheKey || "painting").toLowerCase().trim();
  return `https://veltrixhub.ng/${cleanNiche}`;
}

let cachedClient = null;
async function getDb() {
  if (!cachedClient) {
    cachedClient = new MongoClient(MONGODB_URI, { maxPoolSize: 10, serverSelectionTimeoutMS: 4000 });
    await cachedClient.connect();
  }
  return cachedClient.db(DB_NAME);
}

async function appendLog(db, message) {
  if (!db) return;
  const line = `[${new Date().toISOString()}] ${message}`;
  try {
    await db.collection(STATE_COLLECTION).updateOne(
      { _id: "current_state" },
      {
        $push: {
          logs: {
            $each: [line],
            $slice: -60,
          },
        },
        $set: { lastActivity: new Date() },
      },
      { upsert: true }
    );
  } catch {
    // Safe fallback
  }
}

function extractEmailsIntoSet(html, emailSet) {
  if (!html) return;
  const mailtos = html.match(/mailto:([a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)/gi) || [];
  for (const m of mailtos) {
    const clean = cleanEmail(m);
    if (clean) emailSet.add(clean);
  }
  const matches = html.match(/[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/g) || [];
  for (const e of matches) {
    const clean = cleanEmail(e);
    if (clean) emailSet.add(clean);
  }
}

async function auditAndScrapeWebsite(websiteUrl) {
  if (!websiteUrl || isSocialOrDirectoryUrl(websiteUrl)) {
    return { audit: { isQualified: false, reasons: [] }, emails: [] };
  }
  const emails = new Set();
  let parsed;
  try {
    parsed = new URL(websiteUrl);
  } catch {
    return { audit: { isQualified: false, reasons: [] }, emails: [] };
  }

  let homepageHtml = "";
  let homepageErr = "";
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2200);
    const resp = await fetch(websiteUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) VeltrixScraper/1.0" },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!resp.ok) {
      homepageErr = `HTTP ${resp.status}`;
    } else {
      homepageHtml = await resp.text();
      extractEmailsIntoSet(homepageHtml, emails);
    }
  } catch (err) {
    homepageErr = err.message || "Timeout";
  }

  const audit = auditWebsiteHtml(websiteUrl, homepageHtml, homepageErr);
  if (!audit.isQualified) {
    return { audit, emails: [] };
  }

  const base = `${parsed.protocol}//${parsed.host}`;
  if (emails.size === 0) {
    await Promise.allSettled(
      [`${base}/contact`, `${base}/contact-us`].map(async (u) => {
        try {
          const controller = new AbortController();
          const timeout = setTimeout(() => controller.abort(), 1800);
          const resp = await fetch(u, {
            headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) VeltrixScraper/1.0" },
            signal: controller.signal,
          });
          clearTimeout(timeout);
          if (!resp.ok) return;
          const html = await resp.text();
          extractEmailsIntoSet(html, emails);
        } catch {
          // Ignore timeout
        }
      })
    );
  }

  return { audit, emails: Array.from(emails) };
}

export default async function handler(req, res) {
  req.query = req.query || {};
  req.body = req.body || {};

  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // 1B. GET WHATSAPP NO-WEBSITE LEADS ENDPOINT
  if (req.query.get_whatsapp_leads === "true" || req.query.get_whatsapp_leads === true) {
    try {
      const db = await getDb();
      const nonNgRegexes = NON_NIGERIAN_CITIES.map((c) => new RegExp(`^${c}$`, "i"));
      const baseFilter = {
        whatsapp_digits: { $exists: true, $nin: ["", null] },
        city: { $nin: nonNgRegexes },
      };
      const sentStatuses = ["whatsapp_sent", "whatsapp_followup_sent", "whatsapp_breakup_sent", "whatsapp_replied"];

      // Query all already-sent WhatsApp contacts without cap so newer ready leads never hide past outreach
      const [sentDocs, readyDocs] = await Promise.all([
        db
          .collection(LEADS_COLLECTION)
          .find({
            ...baseFilter,
            $or: [
              { status: { $in: sentStatuses } },
              { whatsapp_sent_at: { $exists: true, $nin: ["", null] } },
            ],
          })
          .sort({ whatsapp_sent_at: -1, updatedAt: -1 })
          .toArray(),
        db
          .collection(LEADS_COLLECTION)
          .find({
            ...baseFilter,
            status: "whatsapp_ready",
            $or: [
              { whatsapp_sent_at: { $exists: false } },
              { whatsapp_sent_at: "" },
              { whatsapp_sent_at: null },
            ],
          })
          .sort({ updatedAt: -1 })
          .limit(2500)
          .toArray(),
      ]);

      const mergedMap = new Map();
      for (const doc of readyDocs) {
        mergedMap.set(doc.whatsapp_digits, doc);
      }
      for (const doc of sentDocs) {
        mergedMap.set(doc.whatsapp_digits, doc);
      }

      const waDocs = Array.from(mergedMap.values()).sort((a, b) => {
        const tA = new Date(a.updatedAt || a.whatsapp_sent_at || 0).getTime();
        const tB = new Date(b.updatedAt || b.whatsapp_sent_at || 0).getTime();
        return tB - tA;
      });

      const leads = waDocs.map((doc) => {
        const norm = normalizeLead(doc);
        return {
          id: doc._id?.toString() || doc.whatsapp_digits,
          business_name: norm.business_name,
          niche: norm.niche,
          city: norm.city,
          state: doc.state || norm.city,
          whatsapp_number: doc.whatsapp_number || doc.phone,
          whatsapp_digits: doc.whatsapp_digits,
          demo_url: norm.demo_url,
          audit_status: doc.audit_status || "No Website Listed",
          address: doc.address || "",
          rating: doc.rating || null,
          status: doc.status || "whatsapp_ready",
          whatsapp_sent_at: doc.whatsapp_sent_at || "",
          whatsapp_followup_sent_at: doc.whatsapp_followup_sent_at || "",
          whatsapp_breakup_sent_at: doc.whatsapp_breakup_sent_at || "",
          whatsapp_replied_at: doc.whatsapp_replied_at || "",
          wa_notes: doc.wa_notes || "",
          wa_click_count: Number(doc.wa_click_count || 0),
          last_wa_clicked_at: doc.last_wa_clicked_at || "",
          demo_view_count: Number(doc.demo_view_count || 0),
          demo_viewed_at: doc.demo_viewed_at || "",
          updatedAt: doc.updatedAt || "",
        };
      });

      return res.status(200).json({
        success: true,
        count: leads.length,
        sent_count: sentDocs.length,
        leads,
      });
    } catch (err) {
      console.error("Error reading WhatsApp leads:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  // 1. GET ALL NIGERIAN EMAIL LEADS ENDPOINT (for frontend table)
  if (req.query.get_leads === "true" || req.query.get_leads === true) {
    try {
      const leadsMap = new Map();
      let cursorState = null;

      // Read MongoDB FIRST so newest Nigerian leads appear at the top
      try {
        const db = await getDb();
        const nonNgRegexes = NON_NIGERIAN_CITIES.map((c) => new RegExp(`^${c}$`, "i"));
        const mongoLeads = await db
          .collection(LEADS_COLLECTION)
          .find({
            email: { $exists: true, $nin: ["", null] },
            city: { $nin: nonNgRegexes },
          })
          .sort({ createdAt: -1 })
          .limit(1000)
          .toArray();

        for (const doc of mongoLeads) {
          const email = (doc.email || "").trim();
          const lowEmail = email.toLowerCase();
          if (!lowEmail.includes("@") || isForeignCity(doc.city)) continue;

          const niche = doc.niche || "painting";
          const demoUrl = getValidDemoUrl(doc.demo_url, niche);

          leadsMap.set(lowEmail, {
            id: doc._id?.toString() || doc.id || lowEmail,
            business_name: doc.business_name || doc.businessName,
            contact_name: doc.contact_name || "The Managing Director",
            email: email,
            phone: doc.phone || "",
            niche: niche,
            city: doc.city || "Lagos",
            state: doc.state || doc.city || "Lagos",
            demo_url: demoUrl,
            website_url: doc.website_url || doc.website || "",
            pitch_track: doc.pitch_track || "",
            audit_reasons: doc.audit_reasons || [],
            audit_status: doc.audit_status || "",
            hasWebsite: doc.hasWebsite,
            is_deliverable: doc.is_deliverable,
            status: doc.status || "pending",
            first_sent_at: doc.first_sent_at || "",
            followup_sent_at: doc.followup_sent_at || "",
            breakup_sent_at: doc.breakup_sent_at || "",
            replied_at: doc.replied_at || "",
            rating: doc.rating || null,
            wa_cross_touched_at: doc.wa_cross_touched_at || "",
            demo_view_count: Number(doc.demo_view_count || 0),
            demo_viewed_at: doc.demo_viewed_at || "",
            sent_at: doc.sent_at || "",
            sent_by: doc.sent_by || "",
            source: doc.source || "MongoDB Atlas",
            createdAt: doc.createdAt,
          });
        }

        const rawCursor = await db.collection(STATE_COLLECTION).findOne({ _id: "extraction_cursor" });
        const idx = rawCursor?.stateIndex || 0;
        const activeState = NIGERIAN_STATES[idx % NIGERIAN_STATES.length];
        cursorState = {
          stateIndex: idx % NIGERIAN_STATES.length,
          currentState: activeState.state,
          currentCity: activeState.city,
          totalStates: NIGERIAN_STATES.length,
          completedStates: rawCursor?.completedStates || [],
        };
      } catch (dbErr) {
        console.warn("MongoDB read notice (fallback to CSV):", dbErr.message);
      }

      // Merge any local CSV leads not yet in MongoDB (skipping any non-Nigerian rows)
      if (fs.existsSync(CSV_PATH)) {
        try {
          const csvContent = fs.readFileSync(CSV_PATH, "utf-8");
          const lines = csvContent.split("\n").map((l) => l.trim()).filter(Boolean);
          for (let i = 1; i < lines.length; i++) {
            const parts = parseCSVLine(lines[i]);
            if (parts.length >= 3) {
              const email = parts[2]?.replace(/^"|"$/g, "").trim();
              const city = parts[4]?.replace(/^"|"$/g, "").trim() || "Lagos";
              if (!email || !email.includes("@") || isForeignCity(city)) continue;

              const lowEmail = email.toLowerCase();
              if (leadsMap.has(lowEmail)) continue;

              const niche = parts[3]?.replace(/^"|"$/g, "").trim() || "painting";
              const urlInParts = parts.find((p) => p.startsWith("http://") || p.startsWith("https://"));
              const demoUrl = getValidDemoUrl(urlInParts || parts[5], niche);

              leadsMap.set(lowEmail, {
                id: `csv-${i}`,
                business_name: parts[0]?.replace(/^"|"$/g, "").trim(),
                contact_name: parts[1]?.replace(/^"|"$/g, "").trim() || "The Managing Director",
                email: email,
                niche: niche,
                city: city,
                state: city,
                demo_url: demoUrl,
                status: parts[6]?.replace(/^"|"$/g, "").trim() || "pending",
                sent_at: parts[7]?.replace(/^"|"$/g, "").trim() || "",
                sent_by: parts[8]?.replace(/^"|"$/g, "").trim() || "",
                source: "CSV Storage",
              });
            }
          }
        } catch (csvErr) {
          console.warn("Notice reading CSV leads:", csvErr.message);
        }
      }

      const allLeads = Array.from(leadsMap.values());
      return res.status(200).json({
        success: true,
        count: allLeads.length,
        leads: allLeads,
        cursor: cursorState,
      });
    } catch (err) {
      console.error("Error reading leads:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  // 1C. MANUAL ADD NIGERIAN LEAD ENDPOINT
  const reqMode = req.query.mode || req.body?.mode || "";
  if (req.method === "POST" && reqMode === "add_lead") {
    try {
      const { business_name, contact_name, email, niche = "painting", city = "Lagos", demo_url } = req.body;
      const cleanEm = cleanEmail(email);
      if (!business_name || !cleanEm) {
        return res.status(400).json({ success: false, error: "Valid business name and email address are required." });
      }
      if (isForeignCity(city)) {
        return res.status(400).json({ success: false, error: "Only Nigerian business locations are permitted." });
      }

      const hasMx = await isDomainDeliverable(cleanEm);
      const validDemo = getValidDemoUrl(demo_url, niche);
      const nowIso = new Date().toISOString();

      const leadRecord = {
        business_name: business_name.trim(),
        businessName: business_name.trim(),
        contact_name: (contact_name || "The Managing Director").trim(),
        email: cleanEm,
        niche: niche.trim().toLowerCase(),
        industry: niche.trim().toLowerCase(),
        city: city.trim() || "Lagos",
        state: city.trim() || "Lagos",
        country: "Nigeria",
        demo_url: validDemo,
        status: hasMx ? "pending" : "invalid_domain",
        is_deliverable: hasMx,
        mx_verified: hasMx,
        source: "Manual Dashboard Entry",
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      const db = await getDb();
      await db.collection(LEADS_COLLECTION).updateOne(
        { email: cleanEm },
        { $set: leadRecord },
        { upsert: true }
      );

      try {
        if (fs.existsSync(CSV_PATH)) {
          const csvRow = `"${leadRecord.business_name.replace(/"/g, '""')}","${leadRecord.contact_name.replace(/"/g, '""')}","${cleanEm}","${leadRecord.niche}","${leadRecord.city}","${validDemo}","${leadRecord.status}","",""\n`;
          fs.appendFileSync(CSV_PATH, csvRow, "utf-8");
        }
      } catch {
        // Read-only filesystem safe
      }

      return res.status(200).json({
        success: true,
        lead: leadRecord,
        message: hasMx
          ? `Added ${leadRecord.business_name} (${leadRecord.city}) to Nigerian outreach queue.`
          : `Saved ${leadRecord.business_name}, but domain has no MX record (marked invalid_domain).`,
      });
    } catch (err) {
      return res.status(500).json({ success: false, error: err.message });
    }
  }

  // 2. AUTOMATED NIGERIAN STATE-ROTATING LEAD EXTRACTION ENDPOINT
  const requestedCount = parseInt(req.query.count || req.body?.count || "8", 10);
  const targetCount = Math.min(Math.max(requestedCount, 1), 10);
  const targetNiche = req.query.niche || req.body?.niche || null;
  const targetStateParam = req.query.state || req.body?.state || req.query.city || req.body?.city || null;
  const isDailyAuto = reqMode === "daily" || req.query.auto === "true";
  const startTime = Date.now();
  const TIME_BUDGET_MS = 6200; // Leave generous buffer under Vercel's 10s limit so cursor always saves cleanly

  try {
    let db = null;
    let leadsCol = null;
    try {
      db = await getDb();
      leadsCol = db.collection(LEADS_COLLECTION);
    } catch (dbErr) {
      console.warn("Notice: MongoDB connection unavailable during extraction:", dbErr.message);
    }

    // Load persistent cursor for Nigerian State rotation
    let cursor = {
      stateIndex: 0,
      nicheIndex: 0,
      districtIndex: 0,
      completedStates: [],
      zeroHitQueriesInState: 0,
    };

    if (db) {
      try {
        const savedCursor = await db.collection(STATE_COLLECTION).findOne({ _id: "extraction_cursor" });
        if (savedCursor) {
          cursor = {
            stateIndex: Number(savedCursor.stateIndex || 0) % NIGERIAN_STATES.length,
            nicheIndex: Number(savedCursor.nicheIndex || 0),
            districtIndex: Number(savedCursor.districtIndex || 0),
            completedStates: Array.isArray(savedCursor.completedStates) ? savedCursor.completedStates : [],
            zeroHitQueriesInState: Number(savedCursor.zeroHitQueriesInState || 0),
          };
        }
      } catch {
        // Ignore cursor read fallback
      }
    }

    // Load existing emails & WhatsApp digits to prevent duplicates
    const existingEmails = new Set();
    const existingWaDigits = new Set();
    if (leadsCol) {
      try {
        const existingDocs = await leadsCol.find({}, { projection: { email: 1, whatsapp_digits: 1 } }).toArray();
        for (const d of existingDocs) {
          if (d.email) existingEmails.add(d.email.toLowerCase().trim());
          if (d.whatsapp_digits) existingWaDigits.add(String(d.whatsapp_digits).trim());
        }
      } catch (colErr) {
        console.warn("Notice reading existing docs:", colErr.message);
      }
    }

    if (fs.existsSync(CSV_PATH)) {
      try {
        const csvContent = fs.readFileSync(CSV_PATH, "utf-8");
        const lines = csvContent.split("\n").filter(Boolean);
        for (let i = 1; i < lines.length; i++) {
          const parts = parseCSVLine(lines[i]);
          if (parts[2] && parts[2].includes("@")) {
            existingEmails.add(parts[2].replace(/^"|"$/g, "").trim().toLowerCase());
          }
        }
      } catch {
        // Ignore CSV error
      }
    }

    const newlyExtracted = [];
    const allNicheKeys = Object.keys(EXTRACTION_NICHES);
    const nicheKeys =
      targetNiche && targetNiche !== "all" && EXTRACTION_NICHES[targetNiche]
        ? [targetNiche]
        : allNicheKeys;

    const explicitStateRequested =
      targetStateParam && targetStateParam !== "all" && !isForeignCity(targetStateParam);

    let activeStateIndices = [];
    if (explicitStateRequested) {
      const qLow = targetStateParam.toLowerCase().trim();
      const matchedIdx = NIGERIAN_STATES.findIndex(
        (s) => s.state.toLowerCase() === qLow || s.city.toLowerCase() === qLow
      );
      activeStateIndices = matchedIdx >= 0 ? [matchedIdx] : [cursor.stateIndex];
    } else {
      // Rotate sequentially across ALL 37 Nigerian states starting from saved cursor
      for (let offset = 0; offset < NIGERIAN_STATES.length; offset++) {
        activeStateIndices.push((cursor.stateIndex + offset) % NIGERIAN_STATES.length);
      }
    }

    let currentStateName = NIGERIAN_STATES[activeStateIndices[0]].state;
    const stateTransitions = [];

    for (const sIdx of activeStateIndices) {
      if (newlyExtracted.length >= targetCount || Date.now() - startTime >= TIME_BUDGET_MS) break;

      const stateEntry = NIGERIAN_STATES[sIdx];
      currentStateName = stateEntry.state;
      let stateExhausted = false;
      let queriesRunInState = 0;
      let hitsInState = 0;

      const startNicheOffset = !explicitStateRequested && sIdx === cursor.stateIndex ? cursor.nicheIndex % nicheKeys.length : 0;
      const orderedNiches = [
        ...nicheKeys.slice(startNicheOffset),
        ...nicheKeys.slice(0, startNicheOffset),
      ];

      for (let nPos = 0; nPos < orderedNiches.length; nPos++) {
        if (newlyExtracted.length >= targetCount || Date.now() - startTime >= TIME_BUDGET_MS || stateExhausted) break;

        const nicheKey = orderedNiches[nPos];
        const nicheInfo = EXTRACTION_NICHES[nicheKey];
        const startDistIdx =
          !explicitStateRequested && sIdx === cursor.stateIndex && nPos === 0
            ? cursor.districtIndex % stateEntry.districts.length
            : 0;

        for (let dIdx = startDistIdx; dIdx < stateEntry.districts.length; dIdx++) {
          if (newlyExtracted.length >= targetCount || Date.now() - startTime >= TIME_BUDGET_MS || stateExhausted) break;

          const district = stateEntry.districts[dIdx];
          const keyword = nicheInfo.keywords[0];
          const queryText = `${keyword} in ${district}, ${stateEntry.city}, ${stateEntry.state} State, Nigeria`;
          queriesRunInState++;

          try {
            const placesResp = await fetch("https://places.googleapis.com/v1/places:searchText", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-Goog-Api-Key": GOOGLE_PLACES_KEY,
                "X-Goog-FieldMask":
                  "places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.websiteUri,places.rating",
              },
              body: JSON.stringify({ textQuery: queryText }),
              signal: AbortSignal.timeout(3500),
            });

            if (placesResp.ok) {
              const placesData = await placesResp.json();
              const allNgPlaces = (placesData.places || []).filter((p) => {
                const bizName = p.displayName?.text?.trim();
                const website = p.websiteUri || "";
                const address = p.formattedAddress || "";
                const phone = p.nationalPhoneNumber || "";
                return (
                  bizName &&
                  isNigerianPlace(address, phone, stateEntry.city) &&
                  !isEnterpriseOrSkipLead(bizName, "", website, "Google Places")
                );
              });

              // Rule A: No-Website (or Social/Business.site only) -> Save to WhatsApp queue
              for (const p of allNgPlaces) {
                const website = (p.websiteUri || "").trim();
                const hasRealSite = Boolean(website && !isSocialOrDirectoryUrl(website) && !/\.business\.site/i.test(website));
                if (hasRealSite) continue;
                const phoneInfo = formatNigerianWhatsApp(p.nationalPhoneNumber || "");
                if (!phoneInfo || existingWaDigits.has(phoneInfo.waDigits)) continue;

                existingWaDigits.add(phoneInfo.waDigits);
                const bizName = p.displayName.text.trim();
                const address = p.formattedAddress || "";
                const locResolved = detectNigerianLocation(address, stateEntry);
                const nowIso = new Date().toISOString();
                const waDoc = {
                  business_name: bizName,
                  businessName: bizName,
                  contact_name: "Team",
                  phone: phoneInfo.display,
                  whatsapp_number: phoneInfo.display,
                  whatsapp_digits: phoneInfo.waDigits,
                  niche: nicheKey,
                  industry: nicheKey,
                  city: locResolved.city,
                  state: locResolved.state,
                  country: "Nigeria",
                  address,
                  demo_url: nicheInfo.demo_url,
                  website_url: website,
                  hasWebsite: false,
                  pitch_track: "no_website",
                  audit_status: website ? "Social/Directory Link Only" : "No Website Listed",
                  rating: p.rating || null,
                  status: "whatsapp_ready",
                  is_deliverable: false,
                  source: "Google Places (No Website - WhatsApp Ready)",
                  createdAt: nowIso,
                  updatedAt: nowIso,
                };
                if (leadsCol) {
                  try {
                    await leadsCol.updateOne(
                      { whatsapp_digits: phoneInfo.waDigits },
                      { $setOnInsert: waDoc },
                      { upsert: true }
                    );
                  } catch {
                    // Safe
                  }
                }
              }

              // Rule B: Poor/Outdated Website -> Audit & scrape MX-verified emails for Email queue
              const candidatePlaces = allNgPlaces.filter((p) => Boolean(p.websiteUri));

              // Audit & scrape candidates concurrently within budget
              const audited = await Promise.all(
                candidatePlaces.slice(0, 8).map(async (p) => {
                  const website = p.websiteUri || "";
                  const { audit, emails } = await auditAndScrapeWebsite(website);
                  return { p, website, audit, emails };
                })
              );

              let queryHits = 0;
              for (const item of audited) {
                if (newlyExtracted.length >= targetCount || Date.now() - startTime >= TIME_BUDGET_MS + 1500) break;
                if (!item.audit.isQualified || item.emails.length === 0) continue;

                const bizName = item.p.displayName.text.trim();
                const phone = item.p.nationalPhoneNumber || "";
                const address = item.p.formattedAddress || "";
                const freshEmails = item.emails.filter((e) => !existingEmails.has(e.toLowerCase()));
                if (freshEmails.length === 0) continue;

                let primaryEmail = null;
                for (const candidate of freshEmails) {
                  if (isEnterpriseOrSkipLead(bizName, candidate, item.website, "Google Places")) continue;
                  if (await isDomainDeliverable(candidate)) {
                    primaryEmail = candidate;
                    break;
                  }
                }

                if (!primaryEmail) continue;
                existingEmails.add(primaryEmail.toLowerCase());
                queryHits++;
                hitsInState++;

                const locResolved = detectNigerianLocation(address, stateEntry);
                const hasWorkingSite = !item.audit.isBrokenOrDead;
                const pitchTrack = classifyLeadPitchTrack({
                  email: primaryEmail,
                  website_url: item.website,
                  hasWebsite: hasWorkingSite,
                  audit_reasons: item.audit.reasons,
                });

                const leadRecord = {
                  business_name: bizName,
                  businessName: bizName,
                  contact_name: "The Managing Director",
                  email: primaryEmail,
                  phone: phone,
                  niche: nicheKey,
                  industry: nicheKey,
                  city: locResolved.city,
                  state: locResolved.state,
                  country: "Nigeria",
                  address: address,
                  demo_url: nicheInfo.demo_url,
                  website_url: item.website,
                  hasWebsite: hasWorkingSite,
                  pitch_track: pitchTrack,
                  audit_reasons: item.audit.reasons,
                  audit_status: item.audit.auditSummary,
                  rating: item.p.rating || null,
                  is_deliverable: true,
                  mx_verified: true,
                  status: "pending",
                  source: "Google Places + Conversion Audit + MX Verification",
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                };

                newlyExtracted.push(leadRecord);

                if (leadsCol) {
                  try {
                    await leadsCol.updateOne(
                      { email: primaryEmail.toLowerCase() },
                      { $set: leadRecord },
                      { upsert: true }
                    );
                  } catch (dbSaveErr) {
                    console.warn("Notice saving lead to MongoDB:", dbSaveErr.message);
                  }
                }

                try {
                  if (fs.existsSync(CSV_PATH)) {
                    const csvRow = `"${bizName.replace(/"/g, '""')}","The Managing Director","${primaryEmail}","${nicheKey}","${locResolved.city}","${nicheInfo.demo_url}","pending","",""\n`;
                    fs.appendFileSync(CSV_PATH, csvRow, "utf-8");
                  }
                } catch {
                  // Read-only filesystem safe
                }
              }

              // Advance cursor coordinates
              if (!explicitStateRequested) {
                cursor.stateIndex = sIdx;
                cursor.districtIndex = dIdx + 1;
                if (cursor.districtIndex >= stateEntry.districts.length) {
                  cursor.districtIndex = 0;
                  const nextNichePos = allNicheKeys.indexOf(nicheKey) + 1;
                  if (nextNichePos >= allNicheKeys.length) {
                    const nextIdx = (sIdx + 1) % NIGERIAN_STATES.length;
                    const nextState = NIGERIAN_STATES[nextIdx];
                    if (!cursor.completedStates.includes(stateEntry.state)) {
                      cursor.completedStates.push(stateEntry.state);
                    }
                    cursor.stateIndex = nextIdx;
                    cursor.nicheIndex = 0;
                    cursor.zeroHitQueriesInState = 0;
                    stateTransitions.push(`${stateEntry.state} -> ${nextState.state}`);
                    await appendLog(db, `[NIGERIA STATE ROTATION] Completed all niches in ${stateEntry.state}; advancing to ${nextState.state} State.`);
                    stateExhausted = true;
                  } else {
                    cursor.nicheIndex = nextNichePos;
                  }
                }
                if (!stateExhausted) {
                  if (queryHits === 0) {
                    cursor.zeroHitQueriesInState = (cursor.zeroHitQueriesInState || 0) + 1;
                  } else {
                    cursor.zeroHitQueriesInState = 0;
                  }
                }
              }
            }
          } catch (err) {
            console.warn("Query error for", queryText, err.message);
          }

          // If a state has yielded zero fresh leads across 3+ consecutive district queries, advance to the next Nigerian state
          if (!explicitStateRequested && cursor.zeroHitQueriesInState >= 3 && hitsInState === 0) {
            const nextIdx = (sIdx + 1) % NIGERIAN_STATES.length;
            const nextState = NIGERIAN_STATES[nextIdx];
            if (!cursor.completedStates.includes(stateEntry.state)) {
              cursor.completedStates.push(stateEntry.state);
            }
            cursor.stateIndex = nextIdx;
            cursor.districtIndex = 0;
            cursor.nicheIndex = 0;
            cursor.zeroHitQueriesInState = 0;
            stateTransitions.push(`${stateEntry.state} -> ${nextState.state}`);
            await appendLog(db, `[NIGERIA STATE ROTATION] ${stateEntry.state} exhausted; advancing to ${nextState.state} State.`);
            stateExhausted = true;
          }
        }
      }

      // Also advance state cursor if all districts/niches for that state completed cleanly
      if (!explicitStateRequested && !stateExhausted && queriesRunInState > 0 && newlyExtracted.length < targetCount && Date.now() - startTime < TIME_BUDGET_MS) {
        const nextIdx = (sIdx + 1) % NIGERIAN_STATES.length;
        const nextState = NIGERIAN_STATES[nextIdx];
        if (!cursor.completedStates.includes(stateEntry.state)) {
          cursor.completedStates.push(stateEntry.state);
        }
        cursor.stateIndex = nextIdx;
        cursor.districtIndex = 0;
        cursor.nicheIndex = 0;
        cursor.zeroHitQueriesInState = 0;
        stateTransitions.push(`${stateEntry.state} -> ${nextState.state}`);
        await appendLog(db, `[NIGERIA STATE ROTATION] Completed scan of ${stateEntry.state}; advancing to ${nextState.state} State.`);
      }
    }

    // Save updated Nigerian state cursor to MongoDB
    if (db && !explicitStateRequested) {
      try {
        await db.collection(STATE_COLLECTION).updateOne(
          { _id: "extraction_cursor" },
          {
            $set: {
              ...cursor,
              lastStateName: NIGERIAN_STATES[cursor.stateIndex].state,
              lastUpdated: new Date().toISOString(),
            },
          },
          { upsert: true }
        );
      } catch {
        // Safe fallback
      }
    }

    const activeStateObj = NIGERIAN_STATES[cursor.stateIndex % NIGERIAN_STATES.length];
    if (isDailyAuto || newlyExtracted.length > 0) {
      await appendLog(
        db,
        `[${isDailyAuto ? "AUTO 7AM NIGERIA PROSPECTOR" : "MANUAL EXTRACT"}] Added ${newlyExtracted.length} verified Nigerian leads (Active State: ${activeStateObj.state}).`
      );
    }

    return res.status(200).json({
      success: true,
      added_count: newlyExtracted.length,
      leads: newlyExtracted,
      currentState: activeStateObj.state,
      currentCity: activeStateObj.city,
      stateIndex: cursor.stateIndex,
      totalStates: NIGERIAN_STATES.length,
      completedStates: cursor.completedStates,
      stateTransitions,
      message: `Extracted ${newlyExtracted.length} verified Nigerian leads (Active region: ${activeStateObj.state}).`,
    });
  } catch (err) {
    console.error("Extraction error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
}
