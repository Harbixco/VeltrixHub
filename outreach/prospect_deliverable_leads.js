// High-Speed Nigerian SME Lead Harvester with 37-State Rotation, Conversion Audit & DNS MX Verification
import { MongoClient } from "mongodb";
import dns from "dns";
import { promisify } from "util";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  cleanEmail,
  isFreeEmailDomain,
  isSocialOrDirectoryUrl,
  isEnterpriseOrSkipLead,
  auditWebsiteHtml,
  classifyLeadPitchTrack,
  formatNigerianWhatsApp,
  NIGERIAN_STATES,
  EXTRACTION_NICHES,
  isNigerianPlace,
  detectNigerianLocation,
} from "../api/_outreachCore.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const resolveMx = promisify(dns.resolveMx);

const GOOGLE_PLACES_KEY =
  process.env.GOOGLE_PLACES_API_KEY || "AIzaSyB0pWJjUV6yBFuefNKZtFsh86v6yIEspLo";

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb+srv://agbajeabiodunkay_db_user:8sh9sZDp89t6sBkU@veltrix-leads.plfrnll.mongodb.net/veltrix_leads?retryWrites=true&w=majority";

const DB_NAME = "veltrix_leads";
const LEADS_COLLECTION = "leads";
const STATE_COLLECTION = "outreach_state";
const CSV_PATH = path.join(__dirname, "leads_veltrixhub.csv");
const DAILY_STATE_PATH = path.join(__dirname, ".daily_state.json");

function withTimeout(promise, ms, fallback = null) {
  let timer;
  const timeoutPromise = new Promise((resolve) => {
    timer = setTimeout(() => resolve(fallback), ms);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => clearTimeout(timer));
}

const mxCache = new Map();
async function verifyMx(email) {
  if (!email || !email.includes("@")) return false;
  const domain = email.split("@")[1].toLowerCase().trim();
  if (mxCache.has(domain)) return mxCache.get(domain);

  try {
    const mx = await withTimeout(resolveMx(domain).catch(() => null), 2500, null);
    const isValid = Boolean(mx && Array.isArray(mx) && mx.length > 0);
    mxCache.set(domain, isValid ? mx[0].exchange : false);
    return isValid ? mx[0].exchange : false;
  } catch {
    mxCache.set(domain, false);
    return false;
  }
}

function extractEmailsFromHtml(html, foundSet) {
  if (!html) return;
  const mailtos = html.match(/mailto:([a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)/gi) || [];
  for (const m of mailtos) {
    const ce = cleanEmail(m);
    if (ce) foundSet.add(ce);
  }
  const regexMatches = html.match(/[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/g) || [];
  for (const r of regexMatches) {
    const ce = cleanEmail(r);
    if (ce) foundSet.add(ce);
  }
}

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

async function auditAndScrapeWebsite(websiteUrl) {
  if (!websiteUrl || isSocialOrDirectoryUrl(websiteUrl)) {
    return { audit: { isQualified: false, reasons: [] }, emails: [] };
  }

  let base = "";
  try {
    const parsed = new URL(websiteUrl);
    base = `${parsed.protocol}//${parsed.host}`;
  } catch {
    return { audit: { isQualified: false, reasons: [] }, emails: [] };
  }

  const found = new Set();
  let homepageHtml = "";
  let homepageErr = "";

  try {
    const homeResp = await fetch(websiteUrl, {
      headers: { "User-Agent": BROWSER_UA },
      signal: AbortSignal.timeout(3000),
    });
    if (!homeResp.ok) {
      homepageErr = `HTTP ${homeResp.status}`;
    } else {
      homepageHtml = await homeResp.text();
      extractEmailsFromHtml(homepageHtml, found);
    }
  } catch (err) {
    homepageErr = err.message || "Request timeout";
  }

  const audit = auditWebsiteHtml(websiteUrl, homepageHtml, homepageErr);
  if (!audit.isQualified) {
    return { audit, emails: [] };
  }

  if (found.size === 0) {
    const secondaryPages = [`${base}/contact`, `${base}/contact-us`, `${base}/about`];
    await Promise.allSettled(
      secondaryPages.map(async (pageUrl) => {
        try {
          const resp = await fetch(pageUrl, {
            headers: { "User-Agent": BROWSER_UA },
            signal: AbortSignal.timeout(2200),
          });
          if (!resp.ok) return;
          const html = await resp.text();
          extractEmailsFromHtml(html, found);
        } catch {
          // Ignore timeout/unreachable subpages
        }
      })
    );
  }

  return { audit, emails: Array.from(found) };
}

async function appendDbLog(stateCol, message) {
  const line = `[${new Date().toISOString()}] ${message}`;
  try {
    await stateCol.updateOne(
      { _id: "current_state" },
      {
        $push: { logs: { $each: [line], $slice: -60 } },
        $set: { lastActivity: new Date() },
      },
      { upsert: true }
    );
  } catch {
    // Safe fallback
  }
}

async function main() {
  console.log("=== STARTING NIGERIA 37-STATE DELIVERABLE LEAD HARVESTER ===");
  const client = new MongoClient(MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  await client.connect();
  const db = client.db(DB_NAME);
  const leadsCol = db.collection(LEADS_COLLECTION);
  const stateCol = db.collection(STATE_COLLECTION);

  // Load saved Nigerian state cursor
  let cursor = {
    stateIndex: 0,
    nicheIndex: 0,
    districtIndex: 0,
    completedStates: [],
    zeroHitQueriesInState: 0,
  };
  const savedCursor = await stateCol.findOne({ _id: "extraction_cursor" });
  if (savedCursor) {
    cursor = {
      stateIndex: Number(savedCursor.stateIndex || 0) % NIGERIAN_STATES.length,
      nicheIndex: Number(savedCursor.nicheIndex || 0),
      districtIndex: Number(savedCursor.districtIndex || 0),
      completedStates: Array.isArray(savedCursor.completedStates) ? savedCursor.completedStates : [],
      zeroHitQueriesInState: Number(savedCursor.zeroHitQueriesInState || 0),
    };
  }

  // Load existing emails, corporate domains & WhatsApp digits to avoid duplicates
  const existingDocs = await leadsCol.find({}, { projection: { email: 1, whatsapp_digits: 1 } }).toArray();
  const existingEmails = new Set(existingDocs.map((d) => (d.email || "").toLowerCase().trim()).filter(Boolean));
  const existingWaDigits = new Set(existingDocs.map((d) => (d.whatsapp_digits || "").trim()).filter(Boolean));
  const existingDomains = new Set(
    Array.from(existingEmails)
      .filter((em) => em.includes("@") && !isFreeEmailDomain(em))
      .map((em) => em.split("@")[1])
  );

  const currentPending = await leadsCol.countDocuments({ status: "pending", is_deliverable: true });
  console.log(`Current pending deliverable leads: ${currentPending}`);

  const TARGET_TOTAL = 75;
  const NEEDED = Math.max(TARGET_TOTAL - currentPending, 35);
  console.log(
    `Targeting ${NEEDED} fresh MX-verified Nigerian leads starting from ${NIGERIAN_STATES[cursor.stateIndex].state} State...`
  );

  let addedCount = 0;
  const nicheKeys = Object.keys(EXTRACTION_NICHES);

  // Traverse Nigerian States starting from persistent cursor
  for (let offset = 0; offset < NIGERIAN_STATES.length; offset++) {
    if (addedCount >= NEEDED) break;

    const sIdx = (cursor.stateIndex + offset) % NIGERIAN_STATES.length;
    const stateEntry = NIGERIAN_STATES[sIdx];
    let stateExhausted = false;
    let hitsInState = 0;
    let consecutiveZeroHitQueries = 0;

    console.log(`\n>>> PROSPECTING STATE [${sIdx + 1}/${NIGERIAN_STATES.length}]: ${stateEntry.state} (${stateEntry.city}), Nigeria <<<`);
    await appendDbLog(stateCol, `[AUTO 7AM NIGERIA PROSPECTOR] Scanning ${stateEntry.state} State (${stateEntry.city})...`);

    const startNicheIdx = offset === 0 ? cursor.nicheIndex % nicheKeys.length : 0;

    for (let nOffset = 0; nOffset < nicheKeys.length; nOffset++) {
      if (addedCount >= NEEDED || stateExhausted) break;

      const nIdx = (startNicheIdx + nOffset) % nicheKeys.length;
      const nicheKey = nicheKeys[nIdx];
      const niche = EXTRACTION_NICHES[nicheKey];
      const startDistIdx = offset === 0 && nOffset === 0 ? cursor.districtIndex % stateEntry.districts.length : 0;

      for (let dIdx = startDistIdx; dIdx < stateEntry.districts.length; dIdx++) {
        if (addedCount >= NEEDED || stateExhausted) break;

        const district = stateEntry.districts[dIdx];
        for (const keyword of niche.keywords.slice(0, 2)) {
          if (addedCount >= NEEDED || stateExhausted) break;

          const query = `${keyword} in ${district}, ${stateEntry.city}, ${stateEntry.state} State, Nigeria`;
          let queryHits = 0;

          try {
            const placesResp = await fetch("https://places.googleapis.com/v1/places:searchText", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "X-Goog-Api-Key": GOOGLE_PLACES_KEY,
                "X-Goog-FieldMask":
                  "places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.websiteUri",
              },
              body: JSON.stringify({ textQuery: query }),
              signal: AbortSignal.timeout(8000),
            });

            if (!placesResp.ok) continue;
            const placesData = await placesResp.json();
            const allNgPlaces = (placesData.places || []).filter((p) => {
              const name = p.displayName?.text?.trim();
              const web = p.websiteUri || "";
              const address = p.formattedAddress || "";
              const phone = p.nationalPhoneNumber || "";
              return (
                name &&
                isNigerianPlace(address, phone, stateEntry.city) &&
                !isEnterpriseOrSkipLead(name, "", web, "Google Places")
              );
            });

            // Save No-Website (or Social/Business.site only) Nigerian businesses to WhatsApp queue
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
              await leadsCol.updateOne(
                { whatsapp_digits: phoneInfo.waDigits },
                {
                  $setOnInsert: {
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
                    demo_url: niche.demo_url,
                    website_url: website,
                    hasWebsite: false,
                    pitch_track: "no_website",
                    audit_status: website ? "Social/Directory Link Only" : "No Website Listed",
                    status: "whatsapp_ready",
                    is_deliverable: false,
                    source: "Google Places (No Website - WhatsApp Ready)",
                    createdAt: nowIso,
                    updatedAt: nowIso,
                  },
                },
                { upsert: true }
              );
            }

            const places = allNgPlaces.filter((p) => Boolean(p.websiteUri));

            const auditedResults = await Promise.all(
              places.map(async (place) => {
                const website = place.websiteUri || "";
                const { audit, emails } = await withTimeout(
                  auditAndScrapeWebsite(website),
                  6000,
                  { audit: { isQualified: false, reasons: [] }, emails: [] }
                );
                return { place, website, audit, emails };
              })
            );

            for (const item of auditedResults) {
              if (addedCount >= NEEDED) break;
              const { place, website, audit, emails: scrapedEmails } = item;
              if (!audit.isQualified || scrapedEmails.length === 0) continue;

              const bizName = place.displayName.text.trim();
              const phone = place.nationalPhoneNumber || "";
              const address = place.formattedAddress || "";
              const locResolved = detectNigerianLocation(address, stateEntry);

              for (const rawEmail of scrapedEmails) {
                const email = rawEmail.toLowerCase().trim();
                const emailDomain = email.split("@")[1] || "";
                if (existingEmails.has(email)) continue;
                if (!isFreeEmailDomain(email) && existingDomains.has(emailDomain)) continue;
                if (isEnterpriseOrSkipLead(bizName, email, website, "Google Places")) continue;

                const mxHost = await verifyMx(email);
                if (!mxHost) continue;

                existingEmails.add(email);
                if (!isFreeEmailDomain(email)) existingDomains.add(emailDomain);
                addedCount++;
                hitsInState++;
                queryHits++;

                const hasWorkingSite = !audit.isBrokenOrDead;
                const pitchTrack = classifyLeadPitchTrack({
                  email,
                  website_url: website,
                  hasWebsite: hasWorkingSite,
                  audit_reasons: audit.reasons,
                });

                const newLead = {
                  business_name: bizName,
                  businessName: bizName,
                  contact_name: "The Managing Director",
                  email,
                  phone,
                  niche: nicheKey,
                  industry: nicheKey,
                  city: locResolved.city,
                  state: locResolved.state,
                  country: "Nigeria",
                  address,
                  demo_url: niche.demo_url,
                  website_url: website,
                  hasWebsite: hasWorkingSite,
                  pitch_track: pitchTrack,
                  audit_reasons: audit.reasons,
                  audit_status: audit.auditSummary,
                  status: "pending",
                  is_deliverable: true,
                  mx_verified: true,
                  mx_host: mxHost,
                  source: "Google Places + Conversion Audit + MX Verification",
                  createdAt: new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                };

                await leadsCol.updateOne({ email }, { $set: newLead }, { upsert: true });

                console.log(
                  `  [QUALIFIED #${addedCount}] ${bizName} (${locResolved.city}, ${locResolved.state}) | ${email} | track=${pitchTrack}`
                );

                try {
                  if (fs.existsSync(CSV_PATH)) {
                    const csvRow = `"${bizName.replace(/"/g, '""')}","The Managing Director","${email}","${nicheKey}","${locResolved.city}","${niche.demo_url}","pending","",""\n`;
                    fs.appendFileSync(CSV_PATH, csvRow, "utf-8");
                  }
                } catch {
                  // CSV safe
                }

                break; // One primary verified lead per business
              }
            }

            // Persist exact cursor after each query
            cursor.stateIndex = sIdx;
            cursor.nicheIndex = nIdx;
            cursor.districtIndex = dIdx + 1;
            if (cursor.districtIndex >= stateEntry.districts.length) {
              cursor.districtIndex = 0;
              cursor.nicheIndex = (nIdx + 1) % nicheKeys.length;
            }

            if (queryHits === 0) {
              consecutiveZeroHitQueries++;
            } else {
              consecutiveZeroHitQueries = 0;
            }

            // If a state has returned 0 new leads across 6 consecutive queries, automatically move to next Nigerian state
            if (consecutiveZeroHitQueries >= 6 && hitsInState === 0) {
              const nextIdx = (sIdx + 1) % NIGERIAN_STATES.length;
              const nextState = NIGERIAN_STATES[nextIdx];
              if (!cursor.completedStates.includes(stateEntry.state)) {
                cursor.completedStates.push(stateEntry.state);
              }
              cursor.stateIndex = nextIdx;
              cursor.nicheIndex = 0;
              cursor.districtIndex = 0;
              console.log(`  [STATE COMPLETE] ${stateEntry.state} exhausted. Moving to ${nextState.state} State, Nigeria.`);
              await appendDbLog(
                stateCol,
                `[NIGERIA STATE ROTATION] Finished ${stateEntry.state}; moving to ${nextState.state} State.`
              );
              stateExhausted = true;
            }
          } catch (err) {
            console.warn(`Query error for "${query}":`, err.message);
          }
        }
      }
    }

    // If full pass over this state's districts/niches finished without hitting quota, advance to next state
    if (!stateExhausted && addedCount < NEEDED) {
      const nextIdx = (sIdx + 1) % NIGERIAN_STATES.length;
      const nextState = NIGERIAN_STATES[nextIdx];
      if (!cursor.completedStates.includes(stateEntry.state)) {
        cursor.completedStates.push(stateEntry.state);
      }
      cursor.stateIndex = nextIdx;
      cursor.nicheIndex = 0;
      cursor.districtIndex = 0;
      console.log(`  [STATE COMPLETE] Finished ${stateEntry.state}. Moving to ${nextState.state} State, Nigeria.`);
      await appendDbLog(
        stateCol,
        `[NIGERIA STATE ROTATION] Finished ${stateEntry.state}; moving to ${nextState.state} State.`
      );
    }
  }

  await stateCol.updateOne(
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

  const finalPending = await leadsCol.countDocuments({ status: "pending", is_deliverable: true });
  try {
    fs.writeFileSync(
      DAILY_STATE_PATH,
      JSON.stringify(
        {
          last_run_date: new Date().toISOString().split("T")[0],
          last_run_timestamp: new Date().toISOString(),
          active_state: NIGERIAN_STATES[cursor.stateIndex].state,
          extracted_count: addedCount,
          total_queue: finalPending,
        },
        null,
        2
      ),
      "utf-8"
    );
  } catch {
    // Ignore local state file error
  }

  await appendDbLog(
    stateCol,
    `[AUTO 7AM COMPLETE] Harvested ${addedCount} verified Nigerian leads. Active State: ${NIGERIAN_STATES[cursor.stateIndex].state}. Queue: ${finalPending}.`
  );

  console.log("\n=======================================================");
  console.log(`HARVEST COMPLETE! Discovered & verified ${addedCount} brand new Nigerian prospects.`);
  console.log(`ACTIVE STATE CURSOR: ${NIGERIAN_STATES[cursor.stateIndex].state} (${cursor.stateIndex + 1}/${NIGERIAN_STATES.length})`);
  console.log(`TOTAL DELIVERABLE LEADS NOW READY IN QUEUE: ${finalPending}`);
  console.log("=======================================================");

  await client.close();
}

main().catch(console.error);
