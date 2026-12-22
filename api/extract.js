// Vercel Serverless Function & Node Handler: Automated Nigerian Google Places Lead Extraction
import { MongoClient } from "mongodb";
import dns from "dns";
import { promisify } from "util";
import fs from "fs";
import path from "path";
import {
  cleanEmail,
  extractEmailsFromHtml,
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
const mxCache = new Map();

function withTimeout(promise, ms, fallback = null) {
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve(fallback), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function isDomainDeliverable(email) {
  if (!email || !email.includes("@")) return false;
  const domain = email.split("@")[1].toLowerCase().trim();
  if (mxCache.has(domain)) return mxCache.get(domain);
  try {
    const mx = await withTimeout(resolveMx(domain).catch(() => null), 1800, null);
    const ok = Boolean(mx && Array.isArray(mx) && mx.length > 0);
    mxCache.set(domain, ok);
    return ok;
  } catch {
    mxCache.set(domain, false);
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

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

function extractEmailsIntoSet(html, emailSet) {
  for (const clean of extractEmailsFromHtml(html)) {
    emailSet.add(clean);
  }
}

async function fetchHtmlWithFallback(targetUrl, timeoutMs = 2800) {
  const tryFetch = async (urlToTry, ms) => {
    const resp = await fetch(urlToTry, {
      headers: {
        "User-Agent": BROWSER_UA,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      redirect: "follow",
      signal: AbortSignal.timeout(ms),
    });
    if (!resp.ok) {
      return { ok: false, err: `HTTP ${resp.status}`, finalUrl: resp.url || urlToTry, html: "" };
    }
    const html = await resp.text();
    return { ok: true, err: "", finalUrl: resp.url || urlToTry, html };
  };

  try {
    return await tryFetch(targetUrl, timeoutMs);
  } catch (err) {
    // Retry alternate protocol quickly (many Nigerian SME domains lack valid SSL or vice versa)
    const altUrl = /^https:\/\//i.test(targetUrl)
      ? targetUrl.replace(/^https:\/\//i, "http://")
      : /^http:\/\//i.test(targetUrl)
        ? targetUrl.replace(/^http:\/\//i, "https://")
        : "";
    if (altUrl) {
      try {
        return await tryFetch(altUrl, 1900);
      } catch {
        // Return original failure reason
      }
    }
    return { ok: false, err: err.message || "Timeout", finalUrl: targetUrl, html: "" };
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

  const homeRes = await fetchHtmlWithFallback(websiteUrl, 2900);
  const homepageHtml = homeRes.html || "";
  const homepageErr = homeRes.err || "";
  if (homepageHtml) {
    extractEmailsIntoSet(homepageHtml, emails);
  }

  const audit = auditWebsiteHtml(websiteUrl, homepageHtml, homepageErr);
  if (!audit.isQualified) {
    return { audit, emails: [] };
  }

  let effectiveBase = `${parsed.protocol}//${parsed.host}`;
  try {
    const finalParsed = new URL(homeRes.finalUrl || websiteUrl);
    effectiveBase = `${finalParsed.protocol}//${finalParsed.host}`;
  } catch {
    // Keep initial base
  }

  if (emails.size === 0) {
    const subpageCandidates = new Set([
      `${effectiveBase}/contact`,
      `${effectiveBase}/contact-us`,
      `${effectiveBase}/about`,
      `${effectiveBase}/about-us`,
    ]);

    if (homepageHtml) {
      for (const match of homepageHtml.matchAll(/href=["']([^"']*(?:contact|about|reach|enquir|connect)[^"']*)["']/gi)) {
        try {
          const abs = new URL(match[1], effectiveBase);
          if (abs.origin === effectiveBase && !/\.(jpg|jpeg|png|webp|pdf|css|js)$/i.test(abs.pathname)) {
            subpageCandidates.add(abs.toString());
          }
        } catch {
          // Ignore malformed href
        }
      }
    }

    await Promise.allSettled(
      Array.from(subpageCandidates)
        .slice(0, 4)
        .map(async (u) => {
          try {
            const resp = await fetch(u, {
              headers: {
                "User-Agent": BROWSER_UA,
                Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
              },
              redirect: "follow",
              signal: AbortSignal.timeout(2200),
            });
            if (!resp.ok) return;
            const html = await resp.text();
            extractEmailsIntoSet(html, emails);
          } catch {
            // Ignore timeout on subpage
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
      let mongoConnected = false;
      let exactPendingCount = null;

      // Read MongoDB FIRST so newest Nigerian leads appear at the top
      try {
        const db = await getDb();
        mongoConnected = true;
        const nonNgRegexes = NON_NIGERIAN_CITIES.map((c) => new RegExp(`^${c}$`, "i"));
        const [mongoLeads, countedPending, rawCursor] = await Promise.all([
          db
            .collection(LEADS_COLLECTION)
            .find({
              email: { $exists: true, $nin: ["", null] },
              city: { $nin: nonNgRegexes },
            })
            .sort({ createdAt: -1 })
            .limit(2500)
            .toArray(),
          db.collection(LEADS_COLLECTION).countDocuments({
            email: { $exists: true, $nin: ["", null] },
            status: "pending",
            is_deliverable: { $ne: false },
            city: { $nin: nonNgRegexes },
          }),
          db.collection(STATE_COLLECTION).findOne({ _id: "extraction_cursor" }),
        ]);
        exactPendingCount = countedPending;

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

        const idx = rawCursor?.stateIndex || 0;
        const activeState = NIGERIAN_STATES[idx % NIGERIAN_STATES.length];
        cursorState = {
          stateIndex: idx % NIGERIAN_STATES.length,
          nicheIndex: Number(rawCursor?.nicheIndex || 0),
          districtIndex: Number(rawCursor?.districtIndex || 0),
          keywordIndex: Number(rawCursor?.keywordIndex || 0),
          currentState: activeState.state,
          currentCity: activeState.city,
          totalStates: NIGERIAN_STATES.length,
          completedStates: rawCursor?.completedStates || [],
        };
      } catch (dbErr) {
        console.warn("MongoDB read notice (fallback to CSV):", dbErr.message);
      }

      // Fallback to local CSV only when MongoDB is unavailable or empty (prevents stale CSV phantom pending counts)
      if ((!mongoConnected || leadsMap.size === 0) && fs.existsSync(CSV_PATH)) {
        try {
          const csvContent = fs.readFileSync(CSV_PATH, "utf-8");
          const lines = csvContent.split("\n").map((l) => l.trim()).filter(Boolean);
          for (let i = 1; i < lines.length; i++) {
            const parts = parseCSVLine(lines[i]);
            if (parts.length >= 3) {
              const cleaned = cleanEmail(parts[2]?.replace(/^"|"$/g, "").trim());
              const city = parts[4]?.replace(/^"|"$/g, "").trim() || "Lagos";
              if (!cleaned || isForeignCity(city)) continue;

              const lowEmail = cleaned.toLowerCase();
              if (leadsMap.has(lowEmail)) continue;

              const niche = parts[3]?.replace(/^"|"$/g, "").trim() || "painting";
              const urlInParts = parts.find((p) => p.startsWith("http://") || p.startsWith("https://"));
              const demoUrl = getValidDemoUrl(urlInParts || parts[5], niche);

              leadsMap.set(lowEmail, {
                id: `csv-${i}`,
                business_name: parts[0]?.replace(/^"|"$/g, "").trim(),
                contact_name: parts[1]?.replace(/^"|"$/g, "").trim() || "The Managing Director",
                email: cleaned,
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
      const computedPendingCount =
        exactPendingCount !== null
          ? exactPendingCount
          : allLeads.filter((l) => (l.status || "pending") === "pending").length;
      return res.status(200).json({
        success: true,
        count: allLeads.length,
        pending_count: computedPendingCount,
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
  const resetCursorRequested = req.query.reset_cursor === "true" || req.body?.reset_cursor === true;
  const startTime = Date.now();
  const TIME_BUDGET_MS = 6400; // Stop starting new queries at 6.4s so audit + cursor save completes safely under Vercel 10s
  const HARD_DEADLINE_MS = 8500;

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
      keywordIndex: 0,
      completedStates: [],
      zeroHitQueriesInState: 0,
    };

    if (db && !resetCursorRequested) {
      try {
        const savedCursor = await db.collection(STATE_COLLECTION).findOne({ _id: "extraction_cursor" });
        if (savedCursor) {
          cursor = {
            stateIndex: Number(savedCursor.stateIndex || 0) % NIGERIAN_STATES.length,
            nicheIndex: Number(savedCursor.nicheIndex || 0),
            districtIndex: Number(savedCursor.districtIndex || 0),
            keywordIndex: Number(savedCursor.keywordIndex || 0),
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

    if (existingEmails.size === 0 && fs.existsSync(CSV_PATH)) {
      try {
        const csvContent = fs.readFileSync(CSV_PATH, "utf-8");
        const lines = csvContent.split("\n").filter(Boolean);
        for (let i = 1; i < lines.length; i++) {
          const parts = parseCSVLine(lines[i]);
          const ce = cleanEmail(parts[2]?.replace(/^"|"$/g, "").trim());
          if (ce) existingEmails.add(ce);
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
      for (let offset = 0; offset < NIGERIAN_STATES.length; offset++) {
        activeStateIndices.push((cursor.stateIndex + offset) % NIGERIAN_STATES.length);
      }
    }

    const stateTransitions = [];
    let fatalPlacesError = "";

    for (let stateLoopPos = 0; stateLoopPos < activeStateIndices.length; stateLoopPos++) {
      if (newlyExtracted.length >= targetCount || Date.now() - startTime >= TIME_BUDGET_MS || fatalPlacesError) break;

      const sIdx = activeStateIndices[stateLoopPos];
      const stateEntry = NIGERIAN_STATES[sIdx];
      let stateExhausted = false;
      let timeBudgetHit = false;
      let hitsInState = 0;
      const isInitialResumeState = !explicitStateRequested && stateLoopPos === 0;
      const startNIdx = isInitialResumeState ? cursor.nicheIndex % nicheKeys.length : 0;

      // In commercial multi-district hubs allow deep exploration before skipping; smaller states check at least 8 niche queries
      const minZeroHitBeforeSkip = stateEntry.districts.length >= 4 ? 15 : 8;

      for (let nIdx = startNIdx; nIdx < nicheKeys.length; nIdx++) {
        if (newlyExtracted.length >= targetCount || stateExhausted || timeBudgetHit || fatalPlacesError) break;
        if (Date.now() - startTime >= TIME_BUDGET_MS) {
          timeBudgetHit = true;
          break;
        }

        const nicheKey = nicheKeys[nIdx];
        const nicheInfo = EXTRACTION_NICHES[nicheKey];
        const keywordsList = Array.isArray(nicheInfo.keywords) && nicheInfo.keywords.length > 0 ? nicheInfo.keywords : [nicheKey];
        const startDIdx =
          isInitialResumeState && nIdx === startNIdx ? cursor.districtIndex % stateEntry.districts.length : 0;

        for (let dIdx = startDIdx; dIdx < stateEntry.districts.length; dIdx++) {
          if (newlyExtracted.length >= targetCount || stateExhausted || timeBudgetHit || fatalPlacesError) break;
          if (Date.now() - startTime >= TIME_BUDGET_MS) {
            timeBudgetHit = true;
            break;
          }

          const district = stateEntry.districts[dIdx];
          const startKIdx =
            isInitialResumeState && nIdx === startNIdx && dIdx === startDIdx
              ? cursor.keywordIndex % keywordsList.length
              : 0;

          for (let kIdx = startKIdx; kIdx < keywordsList.length; kIdx++) {
            if (newlyExtracted.length >= targetCount || stateExhausted || fatalPlacesError) break;
            if (Date.now() - startTime >= TIME_BUDGET_MS) {
              timeBudgetHit = true;
              break;
            }

            const keyword = keywordsList[kIdx];
            const queryText = `${keyword} in ${district}, ${stateEntry.city}, ${stateEntry.state} State, Nigeria`;

            try {
              const placesResp = await fetch("https://places.googleapis.com/v1/places:searchText", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "X-Goog-Api-Key": GOOGLE_PLACES_KEY,
                  "X-Goog-FieldMask":
                    "places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.websiteUri,places.rating",
                },
                body: JSON.stringify({ textQuery: queryText, pageSize: 20 }),
                signal: AbortSignal.timeout(3500),
              });

              if (!placesResp.ok) {
                const errBody = await placesResp.text().catch(() => "");
                const errMsg = `HTTP ${placesResp.status} on Google Places (${errBody.slice(0, 120)})`;
                console.warn("[GOOGLE PLACES ERROR]", errMsg);
                await appendLog(db, `[GOOGLE PLACES ERROR] ${errMsg}`);
                if (placesResp.status === 401 || placesResp.status === 403 || placesResp.status === 429) {
                  fatalPlacesError = errMsg;
                }
                break;
              }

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

              // Rule A: No-Website (or Social/Business.site only) -> Save concurrently to WhatsApp queue
              const waOps = [];
              for (const p of allNgPlaces) {
                const website = (p.websiteUri || "").trim();
                const hasRealSite = Boolean(website && !isSocialOrDirectoryUrl(website) && !/\.business\.site/i.test(website));
                if (hasRealSite) continue;
                const phoneInfo = formatNigerianWhatsApp(p.nationalPhoneNumber || "");
                if (!phoneInfo || existingWaDigits.has(phoneInfo.waDigits)) continue;

                existingWaDigits.add(phoneInfo.waDigits);
                if (!leadsCol) continue;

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
                waOps.push(
                  leadsCol.updateOne(
                    { whatsapp_digits: phoneInfo.waDigits },
                    { $setOnInsert: waDoc },
                    { upsert: true }
                  )
                );
              }
              if (waOps.length > 0) {
                await Promise.allSettled(waOps);
              }

              // Rule B: Existing Website -> Audit conversion gaps & scrape MX-verified business emails across ALL website candidates
              const candidatePlaces = allNgPlaces.filter((p) => {
                const w = (p.websiteUri || "").trim();
                return Boolean(w && !isSocialOrDirectoryUrl(w));
              });

              const remainingAuditWindowMs = Math.max(1800, startTime + HARD_DEADLINE_MS - Date.now() - 800);
              const audited =
                candidatePlaces.length > 0
                  ? await withTimeout(
                      Promise.all(
                        candidatePlaces.slice(0, 20).map(async (p) => {
                          const website = p.websiteUri || "";
                          const { audit, emails } = await auditAndScrapeWebsite(website);
                          return { p, website, audit, emails };
                        })
                      ),
                      remainingAuditWindowMs,
                      []
                    )
                  : [];

              let queryHits = 0;
              for (const item of audited || []) {
                if (newlyExtracted.length >= targetCount || Date.now() - startTime >= HARD_DEADLINE_MS) break;
                if (!item.audit.isQualified || item.emails.length === 0) continue;

                const bizName = item.p.displayName.text.trim();
                const phone = item.p.nationalPhoneNumber || "";
                const address = item.p.formattedAddress || "";
                const freshEmails = item.emails.filter((e) => !existingEmails.has(e.toLowerCase()));
                if (freshEmails.length === 0) continue;

                let primaryEmail = null;
                for (const candidate of freshEmails) {
                  if (Date.now() - startTime >= HARD_DEADLINE_MS) break;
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

              // Advance cursor strictly AFTER finishing this query (keyword -> district -> niche -> state)
              if (!explicitStateRequested) {
                if (queryHits === 0) {
                  cursor.zeroHitQueriesInState = (cursor.zeroHitQueriesInState || 0) + 1;
                } else {
                  cursor.zeroHitQueriesInState = 0;
                }

                if (cursor.zeroHitQueriesInState >= minZeroHitBeforeSkip && hitsInState === 0) {
                  const nextIdx = (sIdx + 1) % NIGERIAN_STATES.length;
                  const nextState = NIGERIAN_STATES[nextIdx];
                  if (!cursor.completedStates.includes(stateEntry.state)) {
                    cursor.completedStates.push(stateEntry.state);
                  }
                  cursor.stateIndex = nextIdx;
                  cursor.nicheIndex = 0;
                  cursor.districtIndex = 0;
                  cursor.keywordIndex = 0;
                  cursor.zeroHitQueriesInState = 0;
                  stateTransitions.push(`${stateEntry.state} -> ${nextState.state}`);
                  await appendLog(db, `[NIGERIA STATE ROTATION] ${stateEntry.state} exhausted after deep query scan; advancing to ${nextState.state} State.`);
                  stateExhausted = true;
                } else if (kIdx + 1 < keywordsList.length) {
                  cursor.stateIndex = sIdx;
                  cursor.nicheIndex = nIdx;
                  cursor.districtIndex = dIdx;
                  cursor.keywordIndex = kIdx + 1;
                } else if (dIdx + 1 < stateEntry.districts.length) {
                  cursor.stateIndex = sIdx;
                  cursor.nicheIndex = nIdx;
                  cursor.districtIndex = dIdx + 1;
                  cursor.keywordIndex = 0;
                } else if (nIdx + 1 < nicheKeys.length) {
                  cursor.stateIndex = sIdx;
                  cursor.nicheIndex = nIdx + 1;
                  cursor.districtIndex = 0;
                  cursor.keywordIndex = 0;
                } else {
                  // Finished all keywords x districts x niches for this state!
                  const nextIdx = (sIdx + 1) % NIGERIAN_STATES.length;
                  const nextState = NIGERIAN_STATES[nextIdx];
                  if (!cursor.completedStates.includes(stateEntry.state)) {
                    cursor.completedStates.push(stateEntry.state);
                  }
                  cursor.stateIndex = nextIdx;
                  cursor.nicheIndex = 0;
                  cursor.districtIndex = 0;
                  cursor.keywordIndex = 0;
                  cursor.zeroHitQueriesInState = 0;
                  stateTransitions.push(`${stateEntry.state} -> ${nextState.state}`);
                  await appendLog(db, `[NIGERIA STATE ROTATION] Completed all niches/keywords in ${stateEntry.state}; advancing to ${nextState.state} State.`);
                  stateExhausted = true;
                }
              }
            } catch (err) {
              console.warn("Query error for", queryText, err.message);
            }
          }
        }
      }
    }

    // Save updated Nigerian state cursor to MongoDB
    if (db && (!explicitStateRequested || resetCursorRequested)) {
      try {
        await db.collection(STATE_COLLECTION).updateOne(
          { _id: "extraction_cursor" },
          {
            $set: {
              ...cursor,
              lastStateName: NIGERIAN_STATES[cursor.stateIndex % NIGERIAN_STATES.length].state,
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

    if (fatalPlacesError && newlyExtracted.length === 0) {
      return res.status(502).json({
        success: false,
        added_count: 0,
        error: fatalPlacesError,
        currentState: activeStateObj.state,
        currentCity: activeStateObj.city,
        stateIndex: cursor.stateIndex,
        totalStates: NIGERIAN_STATES.length,
        completedStates: cursor.completedStates,
      });
    }

    return res.status(200).json({
      success: true,
      added_count: newlyExtracted.length,
      leads: newlyExtracted,
      currentState: activeStateObj.state,
      currentCity: activeStateObj.city,
      stateIndex: cursor.stateIndex,
      nicheIndex: cursor.nicheIndex,
      districtIndex: cursor.districtIndex,
      keywordIndex: cursor.keywordIndex,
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
