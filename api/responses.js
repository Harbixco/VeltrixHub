// Vercel Serverless Function & Node Handler: Inbound Response Center (MongoDB + CSV)
import fs from "fs";
import path from "path";
import { exec } from "child_process";
import { MongoClient } from "mongodb";

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://agbajeabiodunkay_db_user:8sh9sZDp89t6sBkU@veltrix-leads.plfrnll.mongodb.net/veltrix_leads?retryWrites=true&w=majority";

const DB_NAME = "veltrix_leads";
const RESPONSES_COLLECTION = "inbound_responses";
const LEADS_COLLECTION = "leads";

const OUTREACH_DIR = path.join(process.cwd(), "outreach");
const CSV_PATH = path.join(OUTREACH_DIR, "leads_veltrixhub.csv");
const RESPONSES_PATH = path.join(OUTREACH_DIR, "responses.json");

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

  // 1. GET ALL INBOUND RESPONSES
  if (req.method === "GET") {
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

    // Only attempt local python IMAP probe when not running in Vercel serverless
    if (process.env.VERCEL) {
      return res.status(200).json({
        success: true,
        agency: "veltrixhub",
        master_inbound_email: "kayode@veltrixhub.ng",
        imap_enabled: false,
        unread_count: stored.length,
        replies: stored,
        notice:
          "All prospect replies route to kayode@veltrixhub.ng automatically. Log replies here to sync status in MongoDB.",
      });
    }

    const pythonScript = `
import imaplib, ssl, json, os, sys
try:
    mail = imaplib.IMAP4_SSL('imap.zoho.com', 993, timeout=5)
    pwd = os.environ.get('ZOHO_PASSWORD') or 'Face123@@book@@'
    mail.login('kayode@veltrixhub.ng', pwd)
    status, counts = mail.select('INBOX', readonly=True)
    mail.logout()
    print(json.dumps({'imap_enabled': True, 'count': int(counts[0].decode())}))
except Exception as e:
    print(json.dumps({'imap_enabled': False, 'error': str(e)}))
`;

    exec(`python -c "${pythonScript.replace(/"/g, '\\"')}"`, { env: process.env, timeout: 4000 }, (_err, stdout) => {
      let imapStatus = { imap_enabled: false };
      try {
        if (stdout) {
          imapStatus = JSON.parse(stdout.trim());
        }
      } catch {
        // ignore parse error
      }

      return res.status(200).json({
        success: true,
        agency: "veltrixhub",
        master_inbound_email: "kayode@veltrixhub.ng",
        imap_enabled: Boolean(imapStatus.imap_enabled),
        unread_count: stored.length,
        replies: stored,
        notice: imapStatus.imap_enabled
          ? "Zoho IMAP active: streaming incoming prospect replies."
          : "All prospect replies route to kayode@veltrixhub.ng automatically. Log replies here to sync status in MongoDB.",
      });
    });
    return;
  }

  // 2. POST: RECORD A REPLY OR LOG INBOUND NOTE
  if (req.method === "POST") {
    const { email, business_name, message, channel = "Email", sentiment = "interested" } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: "Prospect email is required." });
    }

    const cleanEm = email.toLowerCase().trim();
    const newReply = {
      id: `reply-${Date.now()}`,
      email: cleanEm,
      business_name: business_name || "Valued Prospect",
      message: message || "Prospect expressed interest in website demo and WhatsApp discussion.",
      channel,
      sentiment,
      received_at: new Date().toISOString(),
    };

    if (db) {
      try {
        await db.collection(RESPONSES_COLLECTION).insertOne({ ...newReply });
        await db.collection(LEADS_COLLECTION).updateMany(
          { email: cleanEm },
          { $set: { status: "replied", replied_at: newReply.received_at } }
        );
      } catch (dbErr) {
        console.warn("Notice saving inbound response to MongoDB:", dbErr.message);
      }
    }

    const fileStored = loadStoredResponsesFile();
    fileStored.unshift(newReply);
    saveStoredResponsesFile(fileStored);

    // Update status in CSV if present locally
    if (fs.existsSync(CSV_PATH)) {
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
      message: `Inbound response recorded for ${cleanEm}. Lead status set to 'replied'.`,
      reply: newReply,
    });
  }
}
