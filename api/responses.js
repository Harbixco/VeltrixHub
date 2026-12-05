// Vercel Serverless Function & Node Handler: Inbound Response Center (MongoDB + Pure-Node Zoho IMAP Sync + CSV)
import fs from "fs";
import path from "path";
import tls from "tls";
import { MongoClient } from "mongodb";
import { cleanEmail, formatNigerianWhatsApp } from "./_outreachCore.js";

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://agbajeabiodunkay_db_user:8sh9sZDp89t6sBkU@veltrix-leads.plfrnll.mongodb.net/veltrix_leads?retryWrites=true&w=majority";

const DB_NAME = "veltrix_leads";
const RESPONSES_COLLECTION = "inbound_responses";
const LEADS_COLLECTION = "leads";

const OUTREACH_DIR = path.join(process.cwd(), "outreach");
const CSV_PATH = path.join(OUTREACH_DIR, "leads_veltrixhub.csv");
const RESPONSES_PATH = path.join(OUTREACH_DIR, "responses.json");

const ZOHO_MAILBOXES = [
  "kayode@veltrixhub.ng",
  "christopher@veltrixhub.ng",
  "william@veltrixhub.ng",
];

let cachedClient = null;
async function getDb() {
  if (!cachedClient) {
    cachedClient = new MongoClient(MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 4000,
    });
    await cachedClient.connect();
  }
  return cachedClient.db(DB_NAME);
}

function loadStoredResponsesFile() {
  if (fs.existsSync(RESPONSES_PATH)) {
    try {
      const data = fs.readFileSync(RESPONSES_PATH, "utf-8");
      return JSON.parse(data || "[]");
    } catch {
      return [];
    }
  }
  return [];
}

function saveStoredResponsesFile(responses) {
  try {
    fs.writeFileSync(RESPONSES_PATH, JSON.stringify(responses, null, 2), "utf-8");
  } catch {
    // Read-only serverless filesystem safe
  }
}

function formatImapDate(date) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${String(date.getUTCDate()).padStart(2, "0")}-${months[date.getUTCMonth()]}-${date.getUTCFullYear()}`;
}

function parseHeaderBlocks(raw) {
  const messages = [];
  const parts = String(raw || "").split(/\* \d+ FETCH /i).slice(1);
  for (const part of parts) {
    const fromMatch = part.match(/^From:\s*(.+)$/im);
    const subjMatch = part.match(/^Subject:\s*(.+)$/im);
    const dateMatch = part.match(/^Date:\s*(.+)$/im);
    const msgIdMatch = part.match(/^Message-ID:\s*(.+)$/im);
    const fromRaw = fromMatch ? fromMatch[1].trim() : "";
    const emailMatch = fromRaw.match(/[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/);
    const senderEmail = cleanEmail(emailMatch ? emailMatch[0] : "");
    if (!senderEmail) continue;
    messages.push({
      from: senderEmail,
      subject: subjMatch ? subjMatch[1].trim() : "Reply",
      date: dateMatch ? dateMatch[1].trim() : "",
      message_id: msgIdMatch ? msgIdMatch[1].trim() : "",
    });
  }
  return messages;
}

function fetchRecentInboxHeadersViaTls(user, password) {
  return new Promise((resolve) => {
    const sock = tls.connect(993, "imap.zoho.com", { rejectUnauthorized: false });
    sock.setTimeout(4500);
    let buf = "";
    let step = 0;
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      try {
        sock.destroy();
      } catch {
        // Ignore close error
      }
      resolve(result);
    };
    const send = (cmd) => sock.write(`${cmd}\r\n`);
    const sinceDate = formatImapDate(new Date(Date.now() - 14 * 24 * 60 * 60 * 1000));

    sock.on("data", (chunk) => {
      buf += chunk.toString("utf8");
      if (step === 0 && buf.includes("* OK")) {
        step = 1;
        buf = "";
        send(`A1 LOGIN "${user}" "${password.replace(/"/g, '\\"')}"`);
      } else if (step === 1 && /A1 (OK|NO|BAD)/i.test(buf)) {
        if (!/A1 OK/i.test(buf)) {
          return finish({ user, ok: false, reason: buf.trim() });
        }
        step = 2;
        buf = "";
        send("A2 EXAMINE INBOX");
      } else if (step === 2 && /A2 (OK|NO|BAD)/i.test(buf)) {
        if (!/A2 OK/i.test(buf)) {
          send("A5 LOGOUT");
          return finish({ user, ok: false, reason: buf.trim() });
        }
        step = 3;
        buf = "";
        send(`A3 SEARCH SINCE ${sinceDate}`);
      } else if (step === 3 && /A3 (OK|NO|BAD)/i.test(buf)) {
        const line = buf.match(/\* SEARCH([^\r\n]*)/i)?.[1] || "";
        const ids = line.trim().split(/\s+/).filter(Boolean).slice(-25);
        if (ids.length === 0) {
          send("A5 LOGOUT");
          return finish({ user, ok: true, messages: [] });
        }
        step = 4;
        buf = "";
        send(`A4 FETCH ${ids.join(",")} BODY.PEEK[HEADER.FIELDS (FROM SUBJECT DATE MESSAGE-ID)]`);
      } else if (step === 4 && /A4 (OK|NO|BAD)/i.test(buf)) {
        const messages = parseHeaderBlocks(buf);
        send("A5 LOGOUT");
        return finish({ user, ok: true, messages });
      }
    });

    sock.on("error", (err) => finish({ user, ok: false, reason: err.message }));
    sock.on("timeout", () => finish({ user, ok: false, reason: "IMAP timeout" }));
  });
}

async function syncZohoInboxReplies(db) {
  const password = process.env.ZOHO_PASSWORD || "Face123@@book@@";
  const results = await Promise.all(
    ZOHO_MAILBOXES.map((mailbox) => fetchRecentInboxHeadersViaTls(mailbox, password))
  );

  const enabledBoxes = results.filter((r) => r.ok);
  const imapEnabled = enabledBoxes.length > 0;
  let newlySynced = 0;

  if (imapEnabled && db) {
    const allMessages = enabledBoxes.flatMap((r) =>
      r.messages.map((m) => ({ ...m, mailbox: r.user }))
    );
    const candidateEmails = Array.from(
      new Set(
        allMessages
          .map((m) => m.from)
          .filter((em) => em && !em.endsWith("@veltrixhub.ng") && !em.includes("mailer-daemon"))
      )
    );

    if (candidateEmails.length > 0) {
      const matchedLeads = await db
        .collection(LEADS_COLLECTION)
        .find({ email: { $in: candidateEmails } })
        .toArray();
      const leadByEmail = new Map(matchedLeads.map((l) => [cleanEmail(l.email), l]));

      const existingReplies = await db
        .collection(RESPONSES_COLLECTION)
        .find({ email: { $in: candidateEmails } }, { projection: { email: 1, message_id: 1 } })
        .toArray();
      const existingMsgIds = new Set(existingReplies.map((r) => r.message_id).filter(Boolean));
      const existingEmails = new Set(existingReplies.map((r) => cleanEmail(r.email)).filter(Boolean));

      for (const msg of allMessages) {
        const lead = leadByEmail.get(msg.from);
        if (!lead) continue;
        if (msg.message_id && existingMsgIds.has(msg.message_id)) continue;
        if (!msg.message_id && existingEmails.has(msg.from)) continue;

        const receivedIso = msg.date && !Number.isNaN(new Date(msg.date).getTime())
          ? new Date(msg.date).toISOString()
          : new Date().toISOString();

        const newReply = {
          id: `imap-${Date.now()}-${newlySynced}`,
          message_id: msg.message_id || "",
          email: msg.from,
          business_name: lead.business_name || lead.businessName || msg.from,
          message: `Subject: ${msg.subject} (Inbox: ${msg.mailbox})`,
          channel: "Email",
          sentiment: "interested",
          received_at: receivedIso,
          source: "Zoho IMAP Auto-Sync",
        };
        await db.collection(RESPONSES_COLLECTION).insertOne(newReply);
        await db.collection(LEADS_COLLECTION).updateMany(
          { email: msg.from },
          { $set: { status: "replied", replied_at: receivedIso, updatedAt: new Date().toISOString() } }
        );
        if (msg.message_id) existingMsgIds.add(msg.message_id);
        existingEmails.add(msg.from);
        newlySynced++;
      }
    }
  }

  const disabledReason = results.find((r) => !r.ok)?.reason || "";
  const imapBlockedByAdmin = /yet to enable imap/i.test(disabledReason);

  return {
    imap_enabled: imapEnabled,
    newly_synced: newlySynced,
    notice: imapEnabled
      ? `Zoho IMAP active across ${enabledBoxes.length} mailbox(es)${newlySynced > 0 ? ` • Synced ${newlySynced} new reply(s).` : "."}`
      : imapBlockedByAdmin
        ? "Enable IMAP in Zoho Mail Settings for kayode/christopher/william@veltrixhub.ng to auto-sync replies, or click 'Log Reply / Note' to record replies."
        : "All prospect replies route to kayode@veltrixhub.ng. Log email or WhatsApp replies here to pause automated follow-ups.",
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
    console.warn("MongoDB notice in responses:", err.message);
  }

  // 1. GET ALL INBOUND RESPONSES (+ Zoho IMAP Sync when enabled)
  if (req.method === "GET") {
    const syncInfo = req.query.sync === "false"
      ? { imap_enabled: false, newly_synced: 0, notice: "All prospect replies route to kayode@veltrixhub.ng automatically." }
      : await syncZohoInboxReplies(db);

    let stored = [];
    if (db) {
      try {
        stored = await db
          .collection(RESPONSES_COLLECTION)
          .find({})
          .sort({ received_at: -1 })
          .limit(200)
          .toArray();
      } catch {
        stored = loadStoredResponsesFile();
      }
    } else {
      stored = loadStoredResponsesFile();
    }

    return res.status(200).json({
      success: true,
      agency: "veltrixhub",
      master_inbound_email: "kayode@veltrixhub.ng",
      imap_enabled: syncInfo.imap_enabled,
      newly_synced: syncInfo.newly_synced,
      unread_count: stored.length,
      replies: stored,
      notice: syncInfo.notice,
    });
  }

  // 2. POST: RECORD AN EMAIL OR WHATSAPP REPLY
  if (req.method === "POST") {
    const {
      email = "",
      whatsapp_digits = "",
      phone = "",
      business_name = "",
      message = "",
      channel = "Email",
      sentiment = "interested",
    } = req.body;

    const cleanEm = cleanEmail(email || "") || "";
    const waInfo = formatNigerianWhatsApp(whatsapp_digits || phone || "");
    const cleanWaDigits = waInfo?.waDigits || String(whatsapp_digits || "").replace(/\D/g, "");

    if (!cleanEm && !cleanWaDigits) {
      return res.status(400).json({
        success: false,
        error: "Prospect email or WhatsApp phone number is required.",
      });
    }

    const nowIso = new Date().toISOString();
    const resolvedChannel = cleanWaDigits && !cleanEm ? "WhatsApp" : channel;
    const newReply = {
      id: `reply-${Date.now()}`,
      email: cleanEm,
      whatsapp_digits: cleanWaDigits,
      whatsapp_number: waInfo?.display || phone || "",
      business_name: business_name || "Valued Prospect",
      message: message || `Prospect replied via ${resolvedChannel} expressing interest in preview website.`,
      channel: resolvedChannel,
      sentiment,
      received_at: nowIso,
    };

    if (db) {
      try {
        await db.collection(RESPONSES_COLLECTION).insertOne({ ...newReply });
        if (cleanEm) {
          await db.collection(LEADS_COLLECTION).updateMany(
            { email: cleanEm },
            { $set: { status: "replied", replied_at: nowIso, updatedAt: nowIso } }
          );
        }
        if (cleanWaDigits) {
          await db.collection(LEADS_COLLECTION).updateMany(
            { whatsapp_digits: cleanWaDigits },
            {
              $set: {
                status: "whatsapp_replied",
                whatsapp_replied_at: nowIso,
                ...(message ? { wa_notes: String(message).trim().slice(0, 500) } : {}),
                updatedAt: nowIso,
              },
            }
          );
        }
      } catch (dbErr) {
        console.warn("Notice saving inbound response to MongoDB:", dbErr.message);
      }
    }

    const fileStored = loadStoredResponsesFile();
    fileStored.unshift(newReply);
    saveStoredResponsesFile(fileStored);

    if (cleanEm && fs.existsSync(CSV_PATH)) {
      try {
        const content = fs.readFileSync(CSV_PATH, "utf-8");
        const lines = content.split("\n");
        const updated = lines.map((line) => {
          if (line.toLowerCase().includes(cleanEm)) {
            return line.replace(/,pending,|,sent,|,delivered,/i, ",replied,");
          }
          return line;
        });
        fs.writeFileSync(CSV_PATH, updated.join("\n"), "utf-8");
      } catch {
        // Read-only filesystem safe
      }
    }

    return res.status(200).json({
      success: true,
      message: `Inbound ${resolvedChannel} response recorded for ${cleanEm || waInfo?.display || cleanWaDigits}.`,
      reply: newReply,
    });
  }
}
