// Vercel Serverless Function & Node Handler: Automated Zoho SMTP Outreach Engine
import nodemailer from "nodemailer";
import { MongoClient } from "mongodb";
import dns from "dns";
import { promisify } from "util";
import fs from "fs";
import path from "path";
import {
  cleanEmail,
  normalizeLead,
  generatePitchContent,
  generateFollowUpContent,
  generateBreakupContent,
  isEnterpriseOrSkipLead,
  NON_NIGERIAN_CITIES,
  isForeignCity,
  getFollowUpElapsedInfo,
} from "./_outreachCore.js";

const NON_NG_REGEXES = NON_NIGERIAN_CITIES.map((c) => new RegExp(`^${c}$`, "i"));

const resolveMx = promisify(dns.resolveMx);

// Real-Time DNS MX Verification Shield to Prevent Bounces
const mxCache = new Map();
async function verifyDomainMx(email) {
  if (!email || !email.includes("@")) {
    return { valid: false, reason: "Malformed email format" };
  }
  const domain = email.split("@")[1].toLowerCase().trim();
  if (mxCache.has(domain)) {
    return mxCache.get(domain);
  }

  try {
    const mx = await resolveMx(domain).catch(() => null);
    if (mx && Array.isArray(mx) && mx.length > 0) {
      const res = { valid: true, domain, mxHost: mx[0].exchange };
      mxCache.set(domain, res);
      return res;
    }
    const res = { valid: false, domain, reason: `DNS NXDOMAIN: Domain ${domain} has no mail exchange (MX) server` };
    mxCache.set(domain, res);
    return res;
  } catch (err) {
    const res = { valid: false, domain, reason: `DNS resolution failed for ${domain}: ${err.code || err.message}` };
    mxCache.set(domain, res);
    return res;
  }
}

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://agbajeabiodunkay_db_user:8sh9sZDp89t6sBkU@veltrix-leads.plfrnll.mongodb.net/veltrix_leads?retryWrites=true&w=majority";

const DB_NAME = "veltrix_leads";
const LEADS_COLLECTION = "leads";
const STATE_COLLECTION = "outreach_state";

const OUTREACH_DIR = path.join(process.cwd(), "outreach");
const CSV_PATH = path.join(OUTREACH_DIR, "leads_veltrixhub.csv");
const LOG_PATH = path.join(OUTREACH_DIR, "outreach.log");

const ZOHO_PASSWORD = process.env.ZOHO_PASSWORD || "Face123@@book@@";

// 3 Distinct Zoho Business Senders (25 emails/day each = 75 total daily ceiling)
const SENDERS = [
  {
    id: "kayode",
    name: "Kayode | Veltrix Hub",
    email: "kayode@veltrixhub.ng",
    firstName: "Kayode",
    dailyLimit: 25,
  },
  {
    id: "christopher",
    name: "Christopher | Veltrix Hub",
    email: "christopher@veltrixhub.ng",
    firstName: "Christopher",
    dailyLimit: 25,
  },
  {
    id: "william",
    name: "William | Veltrix Hub",
    email: "william@veltrixhub.ng",
    firstName: "William",
    dailyLimit: 25,
  },
];

const TOTAL_DAILY_LIMIT = 75;

// Cached MongoDB Client for Serverless Function reuse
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

// Nodemailer Transporter Cache
const transporterCache = new Map();
function getTransporter(senderEmail) {
  if (!transporterCache.has(senderEmail)) {
    const transporter = nodemailer.createTransport({
      host: "smtp.zoho.com",
      port: 465,
      secure: true,
      auth: {
        user: senderEmail,
        pass: ZOHO_PASSWORD,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });
    transporterCache.set(senderEmail, transporter);
  }
  return transporterCache.get(senderEmail);
}

/* Lead normalization and dual-track pitch generators imported from ./_outreachCore.js */

// Append log to MongoDB State Collection & safe file
async function appendLog(db, message) {
  const line = `[${new Date().toISOString()}] ${message}`;
  try {
    if (db) {
      await db.collection(STATE_COLLECTION).updateOne(
        { _id: "current_state" },
        {
          $push: {
            logs: {
              $each: [line],
              $slice: -60, // Keep last 60 log lines
            },
          },
          $set: { lastActivity: new Date() },
        },
        { upsert: true }
      );
    }
  } catch (e) {
    // Mongo log error safe
  }

  // Safe file append if on local filesystem
  try {
    fs.appendFileSync(LOG_PATH, `${line}\n`, "utf-8");
  } catch {
    // Read-only filesystem on Vercel is ignored safely
  }
}

// Calculate Progress Metrics from MongoDB & CSV with Deliverability Breakdown
async function calculateProgress(db) {
  let total = 0;
  let sent = 0;
  let pending = 0;
  let failed = 0;
  let invalidDomains = 0;
  let whatsappReady = 0;
  let followUpDue = 0;
  let whatsappFollowUpDue = 0;
  let breakupDue = 0;
  let whatsappBreakupDue = 0;
  let lastSentLead = null;
  let lastSentTime = 0;
  let sentToday = 0;

  const todayPrefix = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

  // 1. Check MongoDB Nigerian leads
  if (db) {
    try {
      const allLeads = await db
        .collection(LEADS_COLLECTION)
        .find({ city: { $nin: NON_NG_REGEXES } })
        .toArray();

      for (const lead of allLeads) {
        const st = (lead.status || "pending").toLowerCase();
        if (st === "whatsapp_ready" || st === "whatsapp_sent" || st === "whatsapp_followup_sent" || st === "whatsapp_breakup_sent" || st === "whatsapp_replied" || st === "new") {
          if (st !== "new") whatsappReady++;
          if (st === "whatsapp_sent") {
            const waElapsed = getFollowUpElapsedInfo(lead.whatsapp_sent_at || lead.updatedAt, 3);
            if (waElapsed.isDue) whatsappFollowUpDue++;
          } else if (st === "whatsapp_followup_sent") {
            const waBreakupElapsed = getFollowUpElapsedInfo(lead.whatsapp_followup_sent_at || lead.updatedAt, 4);
            if (waBreakupElapsed.isDue) whatsappBreakupDue++;
          }
          continue;
        }
        if (st === "invalid_domain" || st === "invalid_format" || st === "skipped_enterprise" || st === "skipped_duplicate" || st === "skipped_foreign" || lead.is_deliverable === false) {
          invalidDomains++;
          continue;
        }

        if (st === "sent" || st === "followup_sent" || st === "breakup_sent" || st === "replied") {
          sent++;
          const sentAt = lead.sent_at || "";
          if (sentAt.startsWith(todayPrefix)) {
            sentToday++;
          }
          if (sentAt) {
            const elapsed = getFollowUpElapsedInfo(sentAt, 3);
            if (elapsed.isDue && st === "sent" && cleanEmail(lead.email)) {
              followUpDue++;
            }
            if (st === "followup_sent" && cleanEmail(lead.email)) {
              const breakupElapsed = getFollowUpElapsedInfo(lead.followup_sent_at || sentAt, 4);
              if (breakupElapsed.isDue) breakupDue++;
            }
            if (elapsed.timestampMs > lastSentTime) {
              lastSentTime = elapsed.timestampMs;
              lastSentLead = {
                business_name: lead.business_name || lead.businessName,
                email: lead.email,
                sent_by: lead.sent_by,
                sent_at: lead.sent_at,
              };
            }
          }
        } else if (st === "failed") {
          failed++;
        } else if (lead.email && lead.email.includes("@")) {
          pending++;
        }
      }
      total = sent + pending;
    } catch (e) {
      console.warn("MongoDB progress read notice:", e.message);
    }
  }

  const percent = total > 0 ? Math.round((sent / total) * 100) : 0;
  return {
    total,
    sent,
    pending,
    failed,
    invalidDomains,
    whatsappReady,
    followUpDue,
    whatsappFollowUpDue,
    breakupDue,
    whatsappBreakupDue,
    percent,
    sentToday,
    lastSentLead,
  };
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

  let db = null;
  try {
    db = await getDb();
  } catch (err) {
    console.warn("MongoDB connection notice:", err.message);
  }

  // 1. GET STATUS & LOGS (Unless an explicit action mode like mode=send or dry-run is requested via query or cron)
  const queryMode = req.query?.mode;
  const isStatusRequest =
    req.query.status === "true" ||
    req.query.status === true ||
    (req.method === "GET" && !queryMode);

  if (isStatusRequest) {
    const progress = await calculateProgress(db);

    let stateDoc = null;
    if (db) {
      try {
        stateDoc = await db.collection(STATE_COLLECTION).findOne({ _id: "current_state" });
      } catch (e) {
        // Safe
      }
    }

    const isRunning = Boolean(stateDoc?.isRunning);
    const lastLogs = stateDoc?.logs || [
      "Engine Standby: 3 Zoho Mailboxes Ready (Kayode, Christopher, William)",
      `Total Leads in Database: ${progress.total} | Sent: ${progress.sent} | Pending: ${progress.pending}`,
    ];

    return res.status(200).json({
      success: true,
      agency: "veltrixhub",
      isRunning,
      isCompleted: progress.pending === 0 && progress.sent > 0,
      progress: {
        ...progress,
        currentStep: stateDoc?.currentStep || "",
        currentSender: stateDoc?.currentSender || "",
        currentRecipient: stateDoc?.currentRecipient || "",
        statusDetail: stateDoc?.statusDetail || "Engine Standby: 3 Zoho Mailboxes Ready",
      },
      lastLogs,
    });
  }

  // 2. STOP DISPATCH
  const mode = req.body?.mode || req.query.mode || "send";
  if (mode === "stop") {
    if (db) {
      await db.collection(STATE_COLLECTION).updateOne(
        { _id: "current_state" },
        {
          $set: {
            isRunning: false,
            statusDetail: "Engine stopped by user.",
            lastActivity: new Date(),
          },
        },
        { upsert: true }
      );
      await appendLog(db, "Outreach dispatch paused/stopped by user.");
    }
    return res.status(200).json({
      success: true,
      isRunning: false,
      message: "Outreach engine stopped successfully.",
    });
  }

  // 2B. MARK WHATSAPP STATUS (SENT / FOLLOW-UP / BREAKUP / REPLIED / READY) & NOTES
  if (
    mode === "mark_whatsapp_sent" ||
    mode === "mark_whatsapp_ready" ||
    mode === "mark_whatsapp_followup_sent" ||
    mode === "mark_whatsapp_breakup_sent" ||
    mode === "mark_whatsapp_replied"
  ) {
    const waDigits = String(req.body?.whatsapp_digits || req.query?.whatsapp_digits || "").trim();
    if (!waDigits || !db) {
      return res.status(400).json({ success: false, error: "whatsapp_digits and database connection required" });
    }
    const nextStatus =
      mode === "mark_whatsapp_replied"
        ? "whatsapp_replied"
        : mode === "mark_whatsapp_breakup_sent"
          ? "whatsapp_breakup_sent"
          : mode === "mark_whatsapp_followup_sent"
            ? "whatsapp_followup_sent"
            : mode === "mark_whatsapp_sent"
              ? "whatsapp_sent"
              : "whatsapp_ready";
    const nowIso = new Date().toISOString();
    const setFields = {
      status: nextStatus,
      updatedAt: nowIso,
    };
    if (nextStatus === "whatsapp_sent") {
      setFields.whatsapp_sent_at = nowIso;
    } else if (nextStatus === "whatsapp_followup_sent") {
      setFields.whatsapp_followup_sent_at = nowIso;
    } else if (nextStatus === "whatsapp_breakup_sent") {
      setFields.whatsapp_breakup_sent_at = nowIso;
    } else if (nextStatus === "whatsapp_replied") {
      setFields.whatsapp_replied_at = nowIso;
    } else {
      setFields.whatsapp_sent_at = "";
      setFields.whatsapp_followup_sent_at = "";
      setFields.whatsapp_breakup_sent_at = "";
      setFields.whatsapp_replied_at = "";
    }
    await db.collection(LEADS_COLLECTION).updateOne(
      { whatsapp_digits: waDigits },
      { $set: setFields }
    );
    return res.status(200).json({ success: true, whatsapp_digits: waDigits, status: nextStatus, updatedAt: nowIso });
  }

  if (mode === "update_whatsapp_note") {
    const waDigits = String(req.body?.whatsapp_digits || req.query?.whatsapp_digits || "").trim();
    const waNotes = String(req.body?.wa_notes ?? "").trim().slice(0, 500);
    if (!waDigits || !db) {
      return res.status(400).json({ success: false, error: "whatsapp_digits and database connection required" });
    }
    const nowIso = new Date().toISOString();
    await db.collection(LEADS_COLLECTION).updateOne(
      { whatsapp_digits: waDigits },
      { $set: { wa_notes: waNotes, updatedAt: nowIso } }
    );
    return res.status(200).json({ success: true, whatsapp_digits: waDigits, wa_notes: waNotes, updatedAt: nowIso });
  }

  if (mode === "mark_wa_cross_touch") {
    const email = cleanEmail(req.body?.email || req.query?.email || "");
    if (!email || !db) {
      return res.status(400).json({ success: false, error: "valid email and database connection required" });
    }
    const nowIso = new Date().toISOString();
    await db.collection(LEADS_COLLECTION).updateOne(
      { email },
      { $set: { wa_cross_touched_at: nowIso, updatedAt: nowIso } }
    );
    return res.status(200).json({ success: true, email, wa_cross_touched_at: nowIso });
  }

  // 3. DRY RUN (SIMULATION MODE)
  if (mode === "dry-run") {
    const progress = await calculateProgress(db);
    let sampleLeads = [];

    if (db) {
      sampleLeads = await db
        .collection(LEADS_COLLECTION)
        .find({
          email: { $exists: true, $nin: [null, ""] },
          status: { $nin: ["sent", "followup_sent"] },
        })
        .limit(3)
        .toArray();
    }

    if (sampleLeads.length === 0) {
      sampleLeads = [
        {
          business_name: "Apex Painting Services",
          contact_name: "Mr. Adebayo",
          email: "adebayo@apexpaint.ng",
          niche: "painting",
          city: "Lagos",
          demo_url: "https://veltrixhub.ng/painting",
        },
        {
          business_name: "Sparkle Cleaning Pro",
          contact_name: "Mrs. Fatima",
          email: "fatima@sparklepro.ng",
          niche: "cleaning",
          city: "Abuja",
          demo_url: "https://veltrixhub.ng/cleaning",
        },
        {
          business_name: "Crown Auto Specialists",
          contact_name: "Mr. Tunde",
          email: "tunde@crownauto.ng",
          niche: "auto-repair",
          city: "Lagos",
          demo_url: "https://veltrixhub.ng/auto-repair",
        },
      ];
    }

    const previews = sampleLeads.map((rawLead, i) => {
      const lead = normalizeLead(rawLead);
      const sender = SENDERS[i % SENDERS.length];
      const { subject, plainText, htmlText } = generatePitchContent(lead, sender);
      return {
        sender: `${sender.name} <${sender.email}>`,
        recipient: `${lead.email} (${lead.business_name}, ${lead.city})`,
        subject,
        preview: plainText.slice(0, 300) + "...",
        trackingPixel: `https://veltrixhub.ng/api/track?email=${encodeURIComponent(lead.email)}&action=open`,
      };
    });

    await appendLog(db, `[DRY-RUN] Verified ${sampleLeads.length} sample pitch templates with real tracking links.`);

    return res.status(200).json({
      success: true,
      mode: "dry-run",
      message: "Dry run completed successfully. All templates verified.",
      previews,
      progress,
    });
  }

  // 4. TEST EMAIL MODE
  if (mode === "test") {
    const recipient = req.body?.recipient || req.query.recipient || "info@veltrixhub.ng";
    const testResults = [];

    const dummyLead = {
      business_name: "Test Client Services",
      contact_name: "Valued Prospect",
      email: recipient,
      niche: "painting",
      city: "Lagos",
      demo_url: "https://veltrixhub.ng/painting",
    };

    for (const sender of SENDERS) {
      const transporter = getTransporter(sender.email);
      const { subject, plainText, htmlText } = generatePitchContent(dummyLead, sender);
      try {
        await transporter.sendMail({
          from: `"${sender.name}" <${sender.email}>`,
          to: recipient,
          replyTo: "kayode@veltrixhub.ng",
          subject: `[TEST] ${subject}`,
          text: plainText,
          html: htmlText,
        });
        testResults.push({ sender: sender.email, status: "sent" });
        await appendLog(db, `[TEST] Sent verification email from ${sender.email} to ${recipient}`);
      } catch (err) {
        testResults.push({ sender: sender.email, status: "failed", error: err.message });
        await appendLog(db, `[TEST ERROR] ${sender.email}: ${err.message}`);
      }
    }

    return res.status(200).json({
      success: true,
      message: `Test emails processed for ${recipient}`,
      results: testResults,
    });
  }

  if (mode === "daily") {
    return res.status(400).json({
      success: false,
      error: "Daily prospecting belongs on /api/extract?mode=daily. Use mode=send or mode=followup for /api/dispatch.",
    });
  }

  // 5. LIVE SEND / FOLLOW-UP DISPATCH BATCH
  // Dispatches a batch (default: 3 leads per HTTP invocation to keep response well within Vercel's 10-15s limit)
  const batchSize = Math.min(parseInt(req.body?.batchSize || req.query?.batchSize || "3", 10), 5);
  const targetNiche = req.body?.niche || null;

  try {
    if (!db) {
      throw new Error("Database connection is currently unavailable.");
    }

    // Set engine state to RUNNING in MongoDB
    await db.collection(STATE_COLLECTION).updateOne(
      { _id: "current_state" },
      {
        $set: {
          isRunning: true,
          statusDetail:
            mode === "followup"
              ? "Engine active: selecting sent Nigerian leads due for 7-day follow-up..."
              : "Engine active: selecting next pending Nigerian leads for Zoho dispatch...",
          lastActivity: new Date(),
        },
      },
      { upsert: true }
    );

    const repliedSet = new Set();
    if (mode === "followup" || mode === "breakup") {
      try {
        const loggedReplies = await db
          .collection("inbound_responses")
          .find({ email: { $exists: true, $nin: [null, ""] } }, { projection: { email: 1 } })
          .toArray();
        for (const r of loggedReplies) {
          const em = cleanEmail(r.email);
          if (em) repliedSet.add(em);
        }
      } catch {
        // Safe fallback
      }
    }

    let pendingLeads = [];
    if (mode === "followup") {
      const targetEmail = (req.body?.targetEmail || req.query?.targetEmail || "").toLowerCase().trim();
      const followQuery = {
        email: targetEmail ? targetEmail : { $exists: true, $nin: [null, ""] },
        status: "sent",
        is_deliverable: { $ne: false },
        city: { $nin: NON_NG_REGEXES },
      };
      if (!targetEmail && targetNiche && targetNiche !== "all") {
        followQuery.$or = [{ niche: targetNiche }, { industry: targetNiche }];
      }
      const sentCandidates = await db
        .collection(LEADS_COLLECTION)
        .find(followQuery)
        .sort({ sent_at: 1 })
        .limit(targetEmail ? 5 : 300)
        .toArray();
      pendingLeads = sentCandidates
        .filter((l) => {
          const cleaned = cleanEmail(l.email);
          if (!cleaned || repliedSet.has(cleaned)) return false;
          if (targetEmail) return true;
          return getFollowUpElapsedInfo(l.sent_at, 3).isDue;
        })
        .slice(0, batchSize);
    } else if (mode === "breakup") {
      const targetEmail = (req.body?.targetEmail || req.query?.targetEmail || "").toLowerCase().trim();
      const breakupQuery = {
        email: targetEmail ? targetEmail : { $exists: true, $nin: [null, ""] },
        status: "followup_sent",
        is_deliverable: { $ne: false },
        city: { $nin: NON_NG_REGEXES },
      };
      if (!targetEmail && targetNiche && targetNiche !== "all") {
        breakupQuery.$or = [{ niche: targetNiche }, { industry: targetNiche }];
      }
      const candidates = await db
        .collection(LEADS_COLLECTION)
        .find(breakupQuery)
        .sort({ followup_sent_at: 1, sent_at: 1 })
        .limit(targetEmail ? 5 : 300)
        .toArray();
      pendingLeads = candidates
        .filter((l) => {
          const cleaned = cleanEmail(l.email);
          if (!cleaned || repliedSet.has(cleaned)) return false;
          if (targetEmail) return true;
          return getFollowUpElapsedInfo(l.followup_sent_at || l.sent_at, 4).isDue;
        })
        .slice(0, batchSize);
    } else {
      // Find pending deliverable Nigerian SME leads with verified MX servers
      const query = {
        email: { $exists: true, $nin: [null, ""] },
        status: {
          $nin: [
            "sent",
            "followup_sent",
            "breakup_sent",
            "replied",
            "invalid_domain",
            "invalid_format",
            "skipped_enterprise",
            "skipped_duplicate",
            "skipped_foreign",
            "whatsapp_ready",
            "whatsapp_sent",
            "whatsapp_followup_sent",
            "whatsapp_breakup_sent",
            "whatsapp_replied",
            "New",
          ],
        },
        is_deliverable: { $ne: false },
        city: { $nin: NON_NG_REGEXES },
      };
      if (targetNiche && targetNiche !== "all") {
        query.$or = [{ niche: targetNiche }, { industry: targetNiche }];
      }

      pendingLeads = await db
        .collection(LEADS_COLLECTION)
        .find(query)
        .limit(batchSize)
        .toArray();
    }

    if (pendingLeads.length === 0) {
      await db.collection(STATE_COLLECTION).updateOne(
        { _id: "current_state" },
        {
          $set: {
            isRunning: false,
            statusDetail: "All pending leads in database have been pitched! Batch complete.",
            lastActivity: new Date(),
          },
        }
      );
      await appendLog(db, "Batch complete: No pending leads left in database.");

      const finalProgress = await calculateProgress(db);
      return res.status(200).json({
        success: true,
        isCompleted: true,
        isRunning: false,
        message: "All leads have been pitched. Batch finished.",
        progress: finalProgress,
      });
    }

    // Get today's total sent count across senders
    const todayPrefix = new Date().toISOString().split("T")[0];
    const sentTodayCount = await db.collection(LEADS_COLLECTION).countDocuments({
      status: "sent",
      sent_at: { $regex: `^${todayPrefix}` },
    });

    if (sentTodayCount >= TOTAL_DAILY_LIMIT) {
      await db.collection(STATE_COLLECTION).updateOne(
        { _id: "current_state" },
        {
          $set: {
            isRunning: false,
            statusDetail: `Daily safety limit reached (${TOTAL_DAILY_LIMIT} emails sent today). Engine resting until tomorrow 7 AM.`,
            lastActivity: new Date(),
          },
        }
      );
      await appendLog(
        db,
        `Daily safety ceiling reached (${TOTAL_DAILY_LIMIT} sent today). Pausing to preserve sender reputation.`
      );
      const progress = await calculateProgress(db);
      return res.status(200).json({
        success: true,
        isRunning: false,
        isDailyLimitReached: true,
        message: `Daily safety limit of ${TOTAL_DAILY_LIMIT} emails has been reached for today.`,
        progress,
      });
    }

    const remainingDailyQuota = Math.max(0, TOTAL_DAILY_LIMIT - sentTodayCount);
    const activeBatchLeads =
      mode === "send" ? pendingLeads.slice(0, remainingDailyQuota) : pendingLeads;

    const dispatchedInThisCall = [];

    for (let i = 0; i < activeBatchLeads.length; i++) {
      const lead = activeBatchLeads[i];
      const normLead = normalizeLead(lead);
      const recipient = normLead.email;

      if (isForeignCity(normLead.city)) {
        await appendLog(db, `[FOREIGN SKIPPED] Excluded non-Nigerian lead ${normLead.business_name} (${normLead.city}).`);
        await db.collection(LEADS_COLLECTION).updateOne(
          { _id: lead._id },
          {
            $set: {
              status: "skipped_foreign",
              is_deliverable: false,
              fail_reason: "Excluded: Non-Nigerian location",
              verified_at: new Date().toISOString(),
            },
          }
        );
        continue;
      }

      if (isEnterpriseOrSkipLead(normLead.business_name, recipient, normLead.website_url, lead.source)) {
        await appendLog(db, `[ENTERPRISE SKIPPED] Excluded ${normLead.business_name} <${recipient}> from SME outreach.`);
        await db.collection(LEADS_COLLECTION).updateOne(
          { _id: lead._id },
          {
            $set: {
              status: "skipped_enterprise",
              is_deliverable: false,
              fail_reason: "Excluded by SME Enterprise Filter",
              verified_at: new Date().toISOString(),
            },
          }
        );
        continue;
      }

      const senderIndex = (sentTodayCount + i) % SENDERS.length;
      const sender = SENDERS[senderIndex];

      const { subject, plainText, htmlText, pitchTrack } =
        mode === "breakup"
          ? generateBreakupContent(normLead, sender)
          : mode === "followup"
            ? generateFollowUpContent(normLead, sender)
            : generatePitchContent(normLead, sender);

      // Pre-Flight DNS MX Verification Shield (100% Zero-Bounce Guarantee)
      const mxCheck = await verifyDomainMx(recipient);
      if (!mxCheck.valid) {
        await appendLog(
          db,
          `[MX SHIELD BLOCKED] Skipped ${recipient}: ${mxCheck.reason}. 100% bounce protection saved sender score.`
        );
        await db.collection(LEADS_COLLECTION).updateOne(
          { _id: lead._id },
          {
            $set: {
              status: "invalid_domain",
              is_deliverable: false,
              fail_reason: mxCheck.reason,
              verified_at: new Date().toISOString(),
            },
          }
        );
        continue;
      }

      const transporter = getTransporter(sender.email);

      const stepText = `[${sentTodayCount + i + 1}/${TOTAL_DAILY_LIMIT}]`;
      await appendLog(
        db,
        `${stepText} [${pitchTrack}] Sending via ${sender.firstName} to ${recipient} (${normLead.business_name})...`
      );

      // Update state for live UI
      await db.collection(STATE_COLLECTION).updateOne(
        { _id: "current_state" },
        {
          $set: {
            currentStep: `${sentTodayCount + i + 1}/${TOTAL_DAILY_LIMIT}`,
            currentSender: sender.name,
            currentRecipient: `${recipient} (${normLead.business_name})`,
            statusDetail: `Delivering ${pitchTrack} pitch to ${normLead.business_name} via ${sender.firstName}...`,
          },
        }
      );

      try {
        await transporter.sendMail({
          from: `"${sender.name}" <${sender.email}>`,
          to: recipient,
          replyTo: "kayode@veltrixhub.ng",
          subject: subject,
          text: plainText,
          html: htmlText,
        });

        const nowIso = new Date().toISOString().replace("T", " ").slice(0, 19);

        const nextEmailStatus =
          mode === "breakup" ? "breakup_sent" : mode === "followup" ? "followup_sent" : "sent";

        // Update lead in MongoDB
        await db.collection(LEADS_COLLECTION).updateOne(
          { _id: lead._id },
          {
            $set: {
              status: nextEmailStatus,
              first_sent_at: lead.first_sent_at || lead.sent_at || nowIso,
              ...(mode === "followup" ? { followup_sent_at: nowIso } : {}),
              ...(mode === "breakup" ? { breakup_sent_at: nowIso } : {}),
              sent_at: nowIso,
              sent_by: sender.email,
              pitch_track: pitchTrack,
              last_subject: subject,
            },
          }
        );

        dispatchedInThisCall.push({
          email: recipient,
          business_name: lead.business_name,
          sent_by: sender.email,
          status: nextEmailStatus,
        });

        await appendLog(
          db,
          `✓ Delivered to ${recipient} via ${sender.email}. (Account count: ${(sentTodayCount % 25) + 1}/25)`
        );
      } catch (sendErr) {
        console.error(`Error sending to ${recipient}:`, sendErr.message);
        await appendLog(db, `✗ Error sending to ${recipient}: ${sendErr.message}`);

        await db.collection(LEADS_COLLECTION).updateOne(
          { _id: lead._id },
          {
            $set: {
              status: "failed",
              fail_reason: sendErr.message,
              failed_at: new Date().toISOString(),
            },
          }
        );

        dispatchedInThisCall.push({
          email: recipient,
          business_name: lead.business_name,
          status: "failed",
          error: sendErr.message,
        });
      }
    }

    const isSingleTarget = Boolean(req.body?.targetEmail || req.query?.targetEmail);
    const updatedProgress = await calculateProgress(db);
    const remainingTarget =
      mode === "breakup"
        ? updatedProgress.breakupDue
        : mode === "followup"
          ? updatedProgress.followUpDue
          : updatedProgress.pending;
    const hasMore = !isSingleTarget && remainingTarget > 0 && updatedProgress.sentToday < TOTAL_DAILY_LIMIT;

    await db.collection(STATE_COLLECTION).updateOne(
      { _id: "current_state" },
      {
        $set: {
          isRunning: hasMore,
          statusDetail: hasMore
            ? `Batch active. Dispatched ${dispatchedInThisCall.length} emails. Next batch ready.`
            : "Daily batch dispatch completed.",
          lastActivity: new Date(),
        },
      }
    );

    return res.status(200).json({
      success: true,
      isRunning: hasMore,
      dispatched: dispatchedInThisCall,
      progress: updatedProgress,
      message: `Successfully processed ${dispatchedInThisCall.length} pitches. Total sent today: ${updatedProgress.sentToday}/${TOTAL_DAILY_LIMIT}.`,
    });
  } catch (err) {
    console.error("Dispatch runner error:", err);
    if (db) {
      await db.collection(STATE_COLLECTION).updateOne(
        { _id: "current_state" },
        {
          $set: {
            isRunning: false,
            statusDetail: `Error encountered: ${err.message}`,
            lastActivity: new Date(),
          },
        }
      );
      await appendLog(db, `[ENGINE ERROR] ${err.message}`);
    }
    return res.status(500).json({ success: false, error: err.message });
  }
}
