/**
 * Shared Pure-JS Outreach Core for Veltrix Hub.
 * Zero Node-only dependencies so both Vercel/CLI Node runners and the Vite frontend import one source of truth.
 */

export const FREE_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.uk",
  "ymail.com",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "icloud.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "mail.com",
  "zohomail.com",
]);

const SOCIAL_OR_DIRECTORY_HOSTS = [
  "facebook.com",
  "fb.com",
  "instagram.com",
  "wa.me",
  "whatsapp.com",
  "twitter.com",
  "x.com",
  "linkedin.com",
  "tiktok.com",
  "youtube.com",
  "youtu.be",
  "linktr.ee",
  "jiji.ng",
  "nairaland.com",
  "vconnect.com",
  "finelib.com",
  "businessesnigeria.com",
  "businesslist.com.ng",
  "yellowpages",
  "clutch.co",
  "google.com",
];

// Major national conglomerates, PLCs, banks, telcos, and multinationals that should not receive SME pitches
const ENTERPRISE_PATTERNS = [
  /\bplc\b/i,
  /\bmtn\b/i,
  /\bairtel\b/i,
  /\bglobacom\b/i,
  /\bdangote\b/i,
  /\bbua\s+(group|cement|foods)\b/i,
  /\blafarge\b/i,
  /\bunn?ilever\b/i,
  /\bnestle\b/i,
  /\bguinness\b/i,
  /\bnigerian breweries\b/i,
  /\bfirst\s*bank\b/i,
  /\bzenith\s*bank\b/i,
  /\baccess\s*bank\b/i,
  /\bgtbank\b/i,
  /\bguaranty\s*trust\b/i,
  /\bstanbic\b/i,
  /\bsterling\s*bank\b/i,
  /\bfidelity\s*bank\b/i,
  /\bwema\s*bank\b/i,
  /\bpaga\b/i,
  /\bpaystack\b/i,
  /\bflutterwave\b/i,
  /\binterswitch\b/i,
  /\bopay\b/i,
  /\bkonga\b/i,
  /\bjumia\b/i,
  /\bjulius[\s-]*berger\b/i,
  /\bcappa\s*(and|&)\s*d'?alberto\b/i,
  /\bsetraco\b/i,
  /\breynolds\s*construction\b/i,
  /\brccnigeria\b/i,
  /\bdantata\s*(&|and)\s*sawoe\b/i,
  /\bitb\s*nigeria\b/i,
  /\bberger\s*paints\b/i,
  /\bcapplc\b/i,
  /\bdulux\b/i,
  /\bmeyer\s*paints\b/i,
  /\bportland\s*paints\b/i,
  /\baluko\s*(&|and)\s*oyebode\b/i,
  /\bbanwo\s*(&|and)\s*ighodalo\b/i,
  /\bolaniwun\s*ajayi\b/i,
  /\btemplars\b/i,
  /\bg\.\s*elias\b/i,
  /\baelex\b/i,
  /\bdetail\s*commercial\b/i,
  /\budo\s*udoma\b/i,
  /\brentokil\b/i,
  /\bcoscharis\b/i,
  /\brt\s*briscoe\b/i,
  /\barnergy\b/i,
  /\bdaystar\s*power\b/i,
  /\bstarsight\s*energy\b/i,
  /\bslot\s*systems\b/i,
  /\bpointek\b/i,
  /\bkara\s*nigeria\b/i,
  /\bessenza\b/i,
  /\bmontaigne\s*place\b/i,
  /\btiffany\s*amber\b/i,
  /\b(mai\s+)?atafo\b/i,
  /\blisa\s*folawiyo\b/i,
  /\borange\s*culture\b/i,
  /\bdavid\s*wej\b/i,
  /\bpwc\b/i,
  /\bkpmg\b/i,
  /\bdeloitte\b/i,
  /\bmckinsey\b/i,
  /\btotalenergies\b/i,
  /\bchevron\b/i,
  /\bshell\b/i,
  /\bseplat\b/i,
  /\boando\b/i,
  /\barab\s*contractors\b/i,
  /\barabcont\b/i,
  /\bccecc\b/i,
  /\bhi[\s-]*tech\s*construction\b/i,
  /\bmothercat\b/i,
  /\btier\s*1\b/i,
  /\bjackson[\s,]*etti\b/i,
  /\bbabalakin\b/i,
  /\bpunuka\b/i,
  /\bchemstar\b/i,
  /\bfinecoat\b/i,
  /\bsmile\s*360\b/i,
  /\belektron\s*energy\b/i,
  /\bsolynta\b/i,
  /\bgeneral\s*hospital\b/i,
  /\bteaching\s*hospital\b/i,
  /\bfederal\s*medical\b/i,
];

const ENTERPRISE_DOMAINS = [
  "julius-berger.com",
  "cappadalberto.com",
  "setraco.net",
  "rccnigeria.com",
  "dantata-sawoe.com",
  "itbng.com",
  "bergerpaintnig.com",
  "capplc.com",
  "meyerpaints.com",
  "portlandpaintsng.com",
  "aluko-oyebode.com",
  "banwo-ighodalo.com",
  "olaniwunajayi.net",
  "templars-law.com",
  "gelias.com",
  "aelex.com",
  "detailsolicitors.com",
  "rentokil-initial.com",
  "coscharisgroup.net",
  "rtbriscoe.com",
  "arnergy.com",
  "daystar-power.com",
  "starsightenergy.com",
  "slot.ng",
  "pointekonline.com",
  "kara.com.ng",
  "essenza.ng",
  "montaigneplace.com",
  "tiffanyamberng.com",
  "atafo.com",
  "lisafolawiyo.com",
  "orangeculture.com.ng",
  "davidwej.com",
];

const SKIP_EMAIL_DOMAINS = new Set([
  "wixpress.com",
  "sentry.io",
  "example.com",
  "domain.com",
  "yourdomain.com",
  "mysite.com",
  "email.com",
  "website.com",
  "yoursite.com",
  "wordpress.org",
  "wordpress.com",
  "wixsite.com",
  "facebook.com",
  "instagram.com",
  "linkedin.com",
  "twitter.com",
  "github.com",
  "cloudflare.com",
  "gravatar.com",
  "google.com",
  "jiji.ng",
]);

const NICHE_LABELS = {
  contractor: "construction and contracting",
  painting: "painting and finishing",
  cleaning: "commercial cleaning",
  "auto-repair": "auto repair and diagnostics",
  "dental-care": "dental care",
  "personal-injury": "legal and advisory",
  electrical: "electrical and solar engineering",
  "pest-control": "pest control and fumigation",
  "plumbing-services": "plumbing services",
  fashion: "fashion and retail",
  perfumes: "fragrance and retail",
  "tech-gadgets": "tech and gadget retail",
};

/** All 36 Nigerian States + FCT Abuja with key commercial districts for sequential state-by-state prospecting. */
export const NIGERIAN_STATES = [
  { state: "Lagos", city: "Lagos", districts: ["Lekki", "Ikeja", "Victoria Island", "Yaba", "Surulere", "Ajah", "Ikoyi", "Maryland"] },
  { state: "FCT Abuja", city: "Abuja", districts: ["Wuse", "Garki", "Maitama", "Jabi", "Gwarinpa", "Asokoro", "Utako"] },
  { state: "Rivers", city: "Port Harcourt", districts: ["GRA", "Trans Amadi", "Peter Odili", "Rumuola"] },
  { state: "Oyo", city: "Ibadan", districts: ["Bodija", "Ring Road", "Dugbe", "Oluyole", "Akobo"] },
  { state: "Ogun", city: "Abeokuta", districts: ["Abeokuta", "Ota", "Sagamu", "Ijebu Ode", "Mowe"] },
  { state: "Kano", city: "Kano", districts: ["Nassarawa GRA", "Sabon Gari", "Tarauni", "Bompai"] },
  { state: "Enugu", city: "Enugu", districts: ["Independence Layout", "New Haven", "GRA", "Ogui"] },
  { state: "Anambra", city: "Awka", districts: ["Awka", "Onitsha", "Nnewi"] },
  { state: "Edo", city: "Benin City", districts: ["GRA", "Sapele Road", "Ugbowo", "Ring Road"] },
  { state: "Delta", city: "Asaba", districts: ["Asaba", "Warri", "Effurun"] },
  { state: "Kaduna", city: "Kaduna", districts: ["Barnawa", "Ungwan Rimi", "Kakuri", "Sabon Tasha"] },
  { state: "Kwara", city: "Ilorin", districts: ["GRA", "Tanke", "Taiwo Road", "Fate"] },
  { state: "Osun", city: "Osogbo", districts: ["Osogbo", "Ile-Ife", "Ilesa"] },
  { state: "Ondo", city: "Akure", districts: ["Alagbaka", "Oba Adesida", "Ijapo Estate", "Owo"] },
  { state: "Ekiti", city: "Ado-Ekiti", districts: ["Ado-Ekiti", "Ikere"] },
  { state: "Akwa Ibom", city: "Uyo", districts: ["Ewet Housing", "Oron Road", "Shelter Afrique", "Eket"] },
  { state: "Cross River", city: "Calabar", districts: ["State Housing", "Marian Road", "Calabar South"] },
  { state: "Plateau", city: "Jos", districts: ["Rayfield", "Bukuru", "Jos North", "Jos South"] },
  { state: "Abia", city: "Aba", districts: ["Aba", "Umuahia"] },
  { state: "Imo", city: "Owerri", districts: ["New Owerri", "World Bank", "Wetheral Road"] },
  { state: "Benue", city: "Makurdi", districts: ["Makurdi", "Gboko"] },
  { state: "Niger", city: "Minna", districts: ["Minna", "Suleja", "Bida"] },
  { state: "Bauchi", city: "Bauchi", districts: ["Bauchi GRA", "Wunti"] },
  { state: "Borno", city: "Maiduguri", districts: ["Maiduguri", "Bama Road"] },
  { state: "Adamawa", city: "Yola", districts: ["Jimeta", "Yola Town"] },
  { state: "Sokoto", city: "Sokoto", districts: ["Sokoto", "Gawon Nama"] },
  { state: "Katsina", city: "Katsina", districts: ["Katsina", "Funtua"] },
  { state: "Kogi", city: "Lokoja", districts: ["Lokoja", "Okene"] },
  { state: "Nasarawa", city: "Lafia", districts: ["Lafia", "Keffi", "Karu"] },
  { state: "Taraba", city: "Jalingo", districts: ["Jalingo"] },
  { state: "Gombe", city: "Gombe", districts: ["Gombe GRA", "Tudun Wada"] },
  { state: "Kebbi", city: "Birnin Kebbi", districts: ["Birnin Kebbi"] },
  { state: "Jigawa", city: "Dutse", districts: ["Dutse", "Hadejia"] },
  { state: "Yobe", city: "Damaturu", districts: ["Damaturu", "Potiskum"] },
  { state: "Zamfara", city: "Gusau", districts: ["Gusau"] },
  { state: "Bayelsa", city: "Yenagoa", districts: ["Yenagoa", "Kpansia"] },
  { state: "Ebonyi", city: "Abakaliki", districts: ["Abakaliki"] },
];

export const EXTRACTION_NICHES = {
  contractor: {
    label: "Building Contractors",
    keywords: ["building contractor", "construction company", "renovation contractor"],
    demo_url: "https://veltrixhub.ng/contractor",
  },
  painting: {
    label: "Painting & Finishing",
    keywords: ["painting company", "house painters", "painting contractor"],
    demo_url: "https://veltrixhub.ng/painting",
  },
  cleaning: {
    label: "Commercial Cleaning",
    keywords: ["cleaning company", "cleaning services", "janitorial services"],
    demo_url: "https://veltrixhub.ng/cleaning",
  },
  "auto-repair": {
    label: "Auto Repair & Diagnostics",
    keywords: ["auto repair workshop", "car mechanic", "auto diagnosis"],
    demo_url: "https://veltrixhub.ng/auto-repair",
  },
  "dental-care": {
    label: "Dental Clinics",
    keywords: ["dental clinic", "dentist practice", "dental hospital"],
    demo_url: "https://veltrixhub.ng/dental-care",
  },
  "personal-injury": {
    label: "Commercial Law Firms",
    keywords: ["law firm", "legal practitioners", "barristers solicitors"],
    demo_url: "https://veltrixhub.ng/law-firm",
  },
  electrical: {
    label: "Solar & Inverter Engineering",
    keywords: ["solar inverter installation company", "electrical contractor", "solar energy systems"],
    demo_url: "https://veltrixhub.ng/electrical",
  },
  "pest-control": {
    label: "Pest Control & Fumigation",
    keywords: ["pest control services", "fumigation company", "termite treatment"],
    demo_url: "https://veltrixhub.ng/pest-control",
  },
  fashion: {
    label: "Fashion & Boutiques",
    keywords: ["fashion boutique", "female clothing store", "bespoke fashion house"],
    demo_url: "https://veltrixhub.ng/fashion",
  },
  perfumes: {
    label: "Luxury Perfumes",
    keywords: ["perfume store", "luxury fragrance boutique", "designer scents"],
    demo_url: "https://veltrixhub.ng/perfumes",
  },
  "tech-gadgets": {
    label: "Tech & Gadgets Stores",
    keywords: ["gadget store", "phone and laptop shop", "smartphones accessories"],
    demo_url: "https://veltrixhub.ng/tech-gadgets",
  },
};

export const NON_NIGERIAN_CITIES = [
  "new york", "los angeles", "miami", "austin", "chicago",
  "atlanta", "seattle", "san francisco", "denver", "scottsdale",
  "nashville", "dallas", "houston", "orlando", "phoenix",
  "london", "manchester", "toronto", "dubai",
];

const FOREIGN_ADDRESS_PATTERNS = [
  /,\s*(usa|united states|u\.s\.a|uk|united kingdom|canada|australia)\b/i,
  /\b(ny|ca|tx|fl|il|ga|wa|co|az|tn)\s+\d{5}\b/i,
];

/** Returns true if a city string is clearly a foreign (non-Nigerian) city. */
export function isForeignCity(city = "") {
  const low = String(city || "").toLowerCase().trim();
  if (!low) return false;
  return NON_NIGERIAN_CITIES.some((c) => low === c || low.includes(c));
}

/** Validates that a Google Places result is actually located in Nigeria. */
export function isNigerianPlace(address = "", phone = "", city = "") {
  const addr = String(address || "").trim();
  const lowAddr = addr.toLowerCase();
  const cleanPhone = String(phone || "").replace(/[\s\-()]/g, "");

  if (isForeignCity(city)) return false;
  if (FOREIGN_ADDRESS_PATTERNS.some((rx) => rx.test(addr))) return false;
  if (NON_NIGERIAN_CITIES.some((c) => lowAddr.includes(c))) return false;

  if (lowAddr.includes("nigeria")) return true;
  if (/^(\+?234|0[789][01]|01\d|09\d)/.test(cleanPhone)) return true;

  // Reject foreign phone prefixes like +1, +44, +971
  if (/^\+(?!234)\d{1,3}/.test(cleanPhone)) return false;

  // Match any Nigerian state or major city inside the formatted address
  return NIGERIAN_STATES.some(
    (s) => lowAddr.includes(s.city.toLowerCase()) || lowAddr.includes(s.state.toLowerCase())
  );
}

/** Resolves the clean Nigerian city/state from a Google Places address and active target state. */
export function detectNigerianLocation(address = "", fallbackEntry = NIGERIAN_STATES[0]) {
  const low = String(address || "").toLowerCase();
  for (const entry of NIGERIAN_STATES) {
    if (low.includes(entry.city.toLowerCase()) || low.includes(entry.state.toLowerCase())) {
      return { city: entry.city, state: entry.state };
    }
    for (const dist of entry.districts) {
      if (dist.length >= 4 && low.includes(dist.toLowerCase())) {
        return { city: entry.city, state: entry.state };
      }
    }
  }
  return {
    city: fallbackEntry?.city || "Lagos",
    state: fallbackEntry?.state || "Lagos",
  };
}

/** Returns readable industry phrase for a niche slug. */
export function getNicheDisplayLabel(niche) {
  const key = (niche || "").toLowerCase().trim();
  return NICHE_LABELS[key] || (key ? key.replace(/-/g, " ") : "service");
}

/** Returns true when email uses a public free webmail domain rather than a custom business domain. */
export function isFreeEmailDomain(email) {
  if (!email || !email.includes("@")) return false;
  const domain = email.split("@")[1].toLowerCase().trim();
  return FREE_EMAIL_DOMAINS.has(domain);
}

/** Returns true when URL points to social media, WhatsApp, or a third-party directory instead of an owned site. */
export function isSocialOrDirectoryUrl(url) {
  if (!url || typeof url !== "string") return false;
  let hostname = "";
  try {
    hostname = new URL(url.trim()).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return false;
  }
  if (!hostname) return false;
  return SOCIAL_OR_DIRECTORY_HOSTS.some(
    (host) => hostname === host || hostname.endsWith(`.${host}`)
  );
}

/** Cleans and validates extracted email syntax, filtering framework and image artifacts. */
export function cleanEmail(raw) {
  if (!raw || typeof raw !== "string") return null;
  const e = raw.trim().replace(/^mailto:/i, "").split("?")[0].replace(/[.,;:)'"]+$/, "").toLowerCase();

  const badExts = [".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif", ".css", ".js", ".map", ".ico", ".woff", ".ttf", ".pdf"];
  if (badExts.some((ext) => e.endsWith(ext))) return null;

  const badTerms = [
    "wixpress",
    "sentry",
    "example",
    "schema",
    "wordpress",
    "domain.com",
    "yourdomain",
    "mysite",
    "your@email",
    "name@email",
    "test@test",
    "user@website",
    "react",
    "webpack",
    "babel",
    "polyfill",
    "segmenter",
    "bundle",
    "lodash",
    "rspack",
    "core-js",
    "node_modules",
    "npm",
    "jsdelivr",
    "unpkg",
    "github",
    "cloudflare",
    "gravatar",
    "akamai",
    "noreply",
    "no-reply",
    "donotreply",
    "mailer-daemon",
    "postmaster@",
    "abuse@",
  ];
  if (badTerms.some((t) => e.includes(t))) return null;

  const parts = e.split("@");
  if (parts.length !== 2) return null;

  const [user, domain] = parts;
  if (!user || user.length > 64 || !domain || domain.length > 120) return null;
  if (/^[\d._-]/.test(domain)) return null;
  if (SKIP_EMAIL_DOMAINS.has(domain)) return null;
  if (domain.endsWith(".gov.ng") || domain.endsWith(".edu.ng")) return null;

  const tld = domain.split(".").pop();
  if (!tld || !/^[a-z]{2,}$/.test(tld)) return null;

  const regex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  if (!regex.test(e)) return null;

  return e;
}

/** Identifies giant PLCs, multinationals, banks, and curated enterprise entries that do not fit SME website outreach. */
export function isEnterpriseOrSkipLead(bizName = "", email = "", websiteUrl = "", source = "") {
  const name = String(bizName || "").trim();
  const em = String(email || "").toLowerCase().trim();
  const domain = em.includes("@") ? em.split("@")[1] : "";

  if (ENTERPRISE_DOMAINS.some((d) => domain === d || domain.endsWith(`.${d}`))) {
    return true;
  }
  if (ENTERPRISE_PATTERNS.some((rx) => rx.test(name) || rx.test(domain))) {
    return true;
  }
  if (websiteUrl && isSocialOrDirectoryUrl(websiteUrl) && domain && SKIP_EMAIL_DOMAINS.has(domain)) {
    return true;
  }
  if (String(source || "").includes("Verified Nigerian Enterprise Directory")) {
    return true;
  }
  return false;
}

/**
 * Audits an existing website HTML payload for concrete mobile and conversion gaps.
 * Returns { isQualified, isBrokenOrDead, reasons, auditSummary }.
 */
export function auditWebsiteHtml(websiteUrl = "", html = "", fetchError = "") {
  const reasons = [];
  const cleanUrl = String(websiteUrl || "").trim();
  const body = String(html || "");

  if (/\.business\.site/i.test(cleanUrl)) {
    reasons.push("Relies on a discontinued Google Business Site link instead of an owned domain");
    return { isQualified: true, isBrokenOrDead: true, reasons, auditSummary: reasons.join("; ") };
  }

  if (fetchError || body.length < 150) {
    reasons.push("Website is slow, timing out, or currently unreachable");
    return { isQualified: true, isBrokenOrDead: true, reasons, auditSummary: reasons.join("; ") };
  }

  if (/^http:\/\//i.test(cleanUrl)) {
    reasons.push("Missing HTTPS SSL encryption (browsers warn visitors 'Not Secure')");
  }

  const hasViewport = /<meta[^>]+name=["']viewport["'][^>]*>/i.test(body);
  if (!hasViewport) {
    reasons.push("Not optimized for mobile screens (missing responsive viewport setup)");
  }

  const hasWhatsappCta = /(wa\.me|api\.whatsapp\.com|whatsapp\.com\/send|whatsapp:|chaty|joinchat|wp-whatsapp|floating-wpp)/i.test(
    body
  );
  if (!hasWhatsappCta) {
    reasons.push("No direct 1-click WhatsApp quote or chat hook for mobile visitors");
  }

  const copyrightMatch = body.match(/(?:©|copyright|&copy;)\s*(?:20\d\d\s*[-–]\s*)?(20\d\d)/i);
  if (copyrightMatch) {
    const year = parseInt(copyrightMatch[1], 10);
    if (!Number.isNaN(year) && year <= 2023) {
      reasons.push(`Outdated site copyright (${year})`);
    }
  }

  return {
    isQualified: reasons.length > 0,
    isBrokenOrDead: false,
    reasons,
    auditSummary: reasons.join("; "),
  };
}

function cleanBrandName(raw = "") {
  let name = String(raw || "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/[#]/g, "Number ")
    .replace(/\s+/g, " ")
    .trim();
  if (!name) return "Your Business";
  // Strip verbose SEO taglines after -, |, or : when Google Places listings append keyword descriptions
  const splitters = [" - ", " | ", " — ", ": "];
  for (const sep of splitters) {
    if (name.includes(sep)) {
      const head = name.split(sep)[0].trim();
      if (head.length >= 4) {
        name = head;
        break;
      }
    }
  }
  if (name.length > 42 && name.includes(",")) {
    const head = name.split(",")[0].trim();
    if (head.length >= 5) name = head;
  }
  return name.trim();
}

/** Normalizes MongoDB and CSV lead schema variants into a consistent object. */
export function normalizeLead(lead = {}) {
  const businessName = cleanBrandName(lead.business_name || lead.businessName || lead.company || "Your Business");
  const contactName = (lead.contact_name || lead.contactName || lead.contact_person || "").trim();
  const email = (lead.email || "").toLowerCase().trim();
  const niche = (lead.niche || lead.industry || "painting").toLowerCase().trim();
  const city = (lead.city || "Lagos").trim();
  let demoUrl = (lead.demo_url || lead.demoUrl || "").trim();
  if (!demoUrl.startsWith("http://") && !demoUrl.startsWith("https://")) {
    demoUrl = `https://veltrixhub.ng/${niche}`;
  }

  const auditReasons = Array.isArray(lead.audit_reasons)
    ? lead.audit_reasons.filter(Boolean)
    : typeof lead.audit_reasons === "string" && lead.audit_reasons.trim()
      ? lead.audit_reasons.split(";").map((s) => s.trim()).filter(Boolean)
      : [];

  return {
    ...lead,
    _id: lead._id,
    business_name: businessName,
    businessName,
    contact_name: contactName,
    email,
    niche,
    city,
    demo_url: demoUrl,
    website_url: (lead.website_url || lead.website || "").trim(),
    audit_reasons: auditReasons,
    audit_status: (lead.audit_status || "").trim(),
    pitch_track: (lead.pitch_track || "").trim(),
    hasWebsite: lead.hasWebsite,
    status: lead.status || "pending",
    sent_at: lead.sent_at || "",
    sent_by: lead.sent_by || "",
  };
}

/**
 * Classifies whether a lead receives the Website Upgrade pitch ('outdated_website')
 * or Launch First Website pitch ('no_website').
 * Custom corporate domains are ALWAYS routed to 'outdated_website' so we never tell
 * an official-domain business that they do not have a website.
 */
export function classifyLeadPitchTrack(rawLead) {
  const lead = normalizeLead(rawLead);
  const freeMail = isFreeEmailDomain(lead.email);

  if (!freeMail) {
    return "outdated_website";
  }

  if (lead.pitch_track === "outdated_website") {
    return "outdated_website";
  }

  if (lead.pitch_track === "no_website" || lead.hasWebsite === false) {
    return "no_website";
  }

  if (lead.website_url || lead.audit_reasons.length > 0) {
    return "outdated_website";
  }

  return "no_website";
}

/** Builds a personalized live demo URL carrying the prospect's business name, city, phone, and email. */
export function getPersonalizedDemoUrl(rawLead = {}) {
  const lead = rawLead && rawLead.business_name ? rawLead : normalizeLead(rawLead);
  const rawBaseUrl =
    lead.demo_url && (lead.demo_url.startsWith("http://") || lead.demo_url.startsWith("https://"))
      ? lead.demo_url.trim()
      : `https://veltrixhub.ng/${(lead.niche || "painting").toLowerCase().trim()}`;
  const baseUrl = rawBaseUrl.replace(/\/personal-injury(?=\/?(?:\?|#|$))/i, "/law-firm");

  try {
    const u = new URL(baseUrl);
    if (/\/personal-injury\/?$/i.test(u.pathname)) {
      u.pathname = u.pathname.replace(/\/personal-injury\/?$/i, "/law-firm");
    }
    if (lead.business_name && lead.business_name !== "Your Business") {
      u.searchParams.set("biz", lead.business_name);
    }
    if (lead.city) {
      u.searchParams.set("city", lead.city);
    }
    const rawWa = formatNigerianWhatsApp(lead.whatsapp_digits || lead.whatsapp_number || lead.phone || "");
    if (rawWa?.waDigits) {
      u.searchParams.set("phone", `+${rawWa.waDigits}`);
    } else if (lead.phone && String(lead.phone).trim()) {
      u.searchParams.set("phone", String(lead.phone).trim());
    }
    const cleanedEmail = cleanEmail(lead.email || "");
    if (cleanedEmail) {
      u.searchParams.set("email", cleanedEmail);
    }
    return u.toString();
  } catch {
    return baseUrl;
  }
}

function buildNaturalGreeting(lead) {
  const cName = (lead.contact_name || "").trim();
  if (!cName || /^(the\s+)?managing\s+director$/i.test(cName)) {
    return `Hello ${lead.business_name} Team,`;
  }
  return `Hello ${cName},`;
}

function translateAuditReasonToOutcome(reason = "") {
  const low = String(reason || "").toLowerCase();
  if (low.includes("https") || low.includes("ssl")) {
    return "visitors opening your link see a 'Not Secure' browser warning before reading a word";
  }
  if (low.includes("viewport") || low.includes("mobile screens")) {
    return "customers on phones have to pinch-and-zoom instead of reading smoothly on mobile";
  }
  if (low.includes("whatsapp")) {
    return "ready buyers on mobile have to copy your number manually instead of tapping once to message you on WhatsApp";
  }
  if (low.includes("slow") || low.includes("unreachable") || low.includes("timing out")) {
    return "your site took too long to load or timed out when tested on mobile data";
  }
  if (low.includes("business.site")) {
    return "your Google profile still points to a discontinued Google Business Site link instead of an owned domain";
  }
  if (low.includes("copyright")) {
    return "the site footer still shows an older year, which makes new clients wonder if the business is active";
  }
  return reason.charAt(0).toLowerCase() + reason.slice(1);
}

function buildAuditObservation(lead, nicheLabel, city) {
  const reasons = (lead.audit_reasons || []).slice(0, 2);
  if (reasons.length > 0) {
    const formatted = reasons.map(translateAuditReasonToOutcome).join(", and ");
    const gapLabel = reasons.length === 1 ? "one quick bottleneck" : "two practical bottlenecks";
    return `While checking your website for ${lead.business_name}, we noticed ${gapLabel}: ${formatted} — which quietly costs ${nicheLabel} firms in ${city} ready-to-buy WhatsApp inquiries.`;
  }

  if (lead.website_url) {
    return `While reviewing your current website for ${lead.business_name}, I noticed an opportunity to capture more mobile visitors in ${city} with faster loading on Nigerian data networks and a direct 1-click WhatsApp quote flow.`;
  }

  return `Even with an established name and official domain, many ${nicheLabel} companies in ${city} lose mobile customers when pages take too long to load or force buyers to fill forms instead of tapping once to chat on WhatsApp.`;
}

/**
 * Generates Dual-Track personalized plain-text and HTML pitch copy with tracking links.
 */
export function generatePitchContent(rawLead, sender = { name: "Kayode | Veltrix Hub" }) {
  const lead = normalizeLead(rawLead);
  const { business_name: businessName, city, niche, email: recipientEmail } = lead;
  const demoUrl = getPersonalizedDemoUrl(lead);
  const nicheLabel = getNicheDisplayLabel(niche);
  const pitchTrack = classifyLeadPitchTrack(lead);
  const greeting = buildNaturalGreeting(lead);

  const encEmail = encodeURIComponent(recipientEmail);
  const encBiz = encodeURIComponent(businessName);
  const encDemo = encodeURIComponent(demoUrl);

  const trackingPixelUrl = `https://veltrixhub.ng/api/track?email=${encEmail}&biz=${encBiz}&action=open`;
  const trackedDemoUrl = `https://veltrixhub.ng/api/track?email=${encEmail}&biz=${encBiz}&url=${encDemo}&action=click`;

  if (pitchTrack === "outdated_website") {
    const subjects = [
      `We configured a live website upgrade for ${businessName} (${city})`,
      `Your updated website preview is ready for ${businessName}`,
      `Pre-configured mobile website concept for ${businessName} (${city})`,
    ];
    const subject = subjects[(recipientEmail.length + businessName.length) % subjects.length];
    const observation = buildAuditObservation(lead, nicheLabel, city);

    const plainText = `${greeting}

I came across ${businessName} while researching established ${nicheLabel} providers in ${city}.

${observation}

I went ahead and configured a live website preview with ${businessName}'s name, ${city} service area, and contact details so you can test it directly against your current site:
Your Configured Website: ${demoUrl}

What upgrading to this pre-configured layout brings to ${businessName}:
1. Ready to Inspect Now: Your business name, location, and direct WhatsApp links are already set up inside the preview.
2. 1-Click WhatsApp Conversion: Mobile visitors tap once to send quote requests straight to your phone.
3. Fast Nigerian Mobile Speed: Engineered cleanly for MTN, Airtel, and Glo networks so ready buyers do not bounce.
4. Zero-Risk Before Paying: Reply with your logo or real photos and we will plug them into this live draft within 24 hours so you approve everything before making any payment. We only onboard 2 to 3 ${nicheLabel} firms per district in ${city}.

Would you like us to swap in ${businessName}'s photos and services so you can take this live this week?

Best regards,

${sender.name}
Digital Growth Partner | Veltrix Hub
WhatsApp / Phone: +234 808 709 8270
Website: https://veltrixhub.ng
Email: info@veltrixhub.ng
`;

    const htmlText = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
  <p>${greeting}</p>
  <p>I came across <strong>${businessName}</strong> while researching established ${nicheLabel} providers in ${city}.</p>
  <p>${observation}</p>
  <p>I went ahead and <strong>already configured a live website preview with ${businessName}'s name, ${city} location, and contact details</strong> so you can test how it performs right alongside your current site:</p>
  <p style="margin: 24px 0;">
    <a href="${trackedDemoUrl}" style="display: inline-block; background-color: #050f2c; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600;">Open ${businessName}'s Configured Site &rarr;</a>
  </p>
  <p><strong>What this upgrade brings to ${businessName}:</strong></p>
  <ul style="padding-left: 20px;">
    <li><strong>Already Configured for You:</strong> Your brand name, service area, and direct WhatsApp routing are loaded in the preview so you can test it immediately.</li>
    <li><strong>1-Click WhatsApp Conversion:</strong> Mobile visitors tap once to send quote or service inquiries straight to your team.</li>
    <li><strong>Fast Mobile Speed:</strong> Engineered cleanly for Nigerian mobile networks so visitors never drop off waiting on heavy pages.</li>
    <li><strong>Zero-Risk Finalization:</strong> Reply with your logo or photos and we will plug them into this draft within 24 hours before making any payment. Limited to 2 to 3 ${nicheLabel} firms per district in ${city}.</li>
  </ul>
  <p>Would you like us to swap in ${businessName}'s real services and photos so we can take this live for you?</p>
  <p style="margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
    <strong>${sender.name}</strong><br>
    Growth Team | Veltrix Hub<br>
    WhatsApp / Phone: <a href="https://wa.me/2348087098270" style="color: #2563eb;">+234 808 709 8270</a><br>
    Website: <a href="https://veltrixhub.ng" style="color: #2563eb;">https://veltrixhub.ng</a>
  </p>
  <img src="${trackingPixelUrl}" width="1" height="1" alt="" style="display:none;width:1px;height:1px;max-height:1px;max-width:1px;opacity:0;border:none;outline:none;" />
</body>
</html>`;

    return { subject, plainText, htmlText, pitchTrack, observation };
  }

  // Track 2: no_website (SMEs with verified Gmail/Yahoo and no active website)
  const subjects = [
    `We configured a live website for ${businessName} (${city})`,
    `Your configured website preview is ready for ${businessName}`,
    `Helping clients in ${city} find ${businessName} on Google & WhatsApp`,
  ];
  const subject = subjects[(recipientEmail.length + businessName.length) % subjects.length];
  const observation = `Most buyers in ${city} check Google before deciding which ${nicheLabel} business to trust. Without a fast mobile website linked directly to your WhatsApp, high-intent customers often message a competitor instead.`;

  const plainText = `${greeting}

I came across ${businessName} while researching ${nicheLabel} businesses in ${city}.

${observation}

I went ahead and configured a ready-to-preview website with ${businessName}'s name, ${city} location, and contact details so you can test it right on your phone:
Your Configured Website: ${demoUrl}

What launching this brings to ${businessName}:
1. Already Set Up for Your Brand: Your business name, service city, and direct WhatsApp links are already loaded into the website for you to inspect.
2. Direct WhatsApp Ordering: Customers tap one button to send orders or quote requests straight to your phone.
3. Zero-Risk Before Paying: Reply with your logo or Instagram handle and we will swap in your real photos and branding within 24 hours before making any payment.
4. Ready in 3 to 5 Days: To keep designs exclusive, we only onboard 2 to 3 ${nicheLabel} businesses per district in ${city}.

Would you like us to plug in ${businessName}'s real services and photos so we can finalize it for you?

Best regards,

${sender.name}
Digital Growth Partner | Veltrix Hub
WhatsApp / Phone: +234 808 709 8270
Website: https://veltrixhub.ng
Email: info@veltrixhub.ng
`;

  const htmlText = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
  <p>${greeting}</p>
  <p>I came across <strong>${businessName}</strong> while researching top ${nicheLabel} services in ${city}.</p>
  <p>${observation}</p>
  <p>I went ahead and <strong>already configured a live website preview with ${businessName}'s name, ${city} details, and WhatsApp links</strong> so you can test how customers will find and message you:</p>
  <p style="margin: 24px 0;">
    <a href="${trackedDemoUrl}" style="display: inline-block; background-color: #050f2c; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600;">Open ${businessName}'s Configured Site &rarr;</a>
  </p>
  <p><strong>What this brings to ${businessName}:</strong></p>
  <ul style="padding-left: 20px;">
    <li><strong>Already Configured for You:</strong> Your brand name, location, and contact buttons are live on the preview link above for immediate inspection.</li>
    <li><strong>Direct WhatsApp Conversion:</strong> Customers click one button and message your team directly.</li>
    <li><strong>Zero-Risk Finalization:</strong> Send your logo or Instagram handle and we will drop in your real photos within 24 hours before making any deposit.</li>
    <li><strong>Fast 3 to 5 Day Delivery:</strong> Limited to 2–3 competing ${nicheLabel} businesses per district in ${city}.</li>
  </ul>
  <p>Would you like us to plug in ${businessName}'s real services and photos so you can review the finished version?</p>
  <p style="margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
    <strong>${sender.name}</strong><br>
    Growth Team | Veltrix Hub<br>
    WhatsApp / Phone: <a href="https://wa.me/2348087098270" style="color: #2563eb;">+234 808 709 8270</a><br>
    Website: <a href="https://veltrixhub.ng" style="color: #2563eb;">https://veltrixhub.ng</a>
  </p>
  <img src="${trackingPixelUrl}" width="1" height="1" alt="" style="display:none;width:1px;height:1px;max-height:1px;max-width:1px;opacity:0;border:none;outline:none;" />
</body>
</html>`;

  return { subject, plainText, htmlText, pitchTrack, observation };
}

/**
 * Generates track-aware 3-day follow-up email copy.
 */
export function generateFollowUpContent(rawLead, sender = { name: "Kayode | Veltrix Hub" }) {
  const lead = normalizeLead(rawLead);
  const { business_name: businessName, city, niche, email: recipientEmail } = lead;
  const demoUrl = getPersonalizedDemoUrl(lead);
  const nicheLabel = getNicheDisplayLabel(niche);
  const pitchTrack = classifyLeadPitchTrack(lead);
  const greeting = buildNaturalGreeting(lead);

  const encEmail = encodeURIComponent(recipientEmail);
  const encBiz = encodeURIComponent(businessName);
  const encDemo = encodeURIComponent(demoUrl);

  const trackingPixelUrl = `https://veltrixhub.ng/api/track?email=${encEmail}&biz=${encBiz}&action=open`;
  const trackedDemoUrl = `https://veltrixhub.ng/api/track?email=${encEmail}&biz=${encBiz}&url=${encDemo}&action=click`;

  const subject =
    pitchTrack === "outdated_website"
      ? `Quick follow-up: ${businessName}'s configured website upgrade`
      : `Quick follow-up: ${businessName}'s configured website (${city})`;

  const contextLine =
    pitchTrack === "outdated_website"
      ? `I wanted to follow up briefly on the upgraded website preview we already configured for ${businessName} in ${city} a few days ago.`
      : `I wanted to follow up briefly on the website preview we already configured with ${businessName}'s details in ${city} a few days ago.`;

  const plainText = `${greeting}

${contextLine}

${businessName}'s name, ${city} location, and WhatsApp lead flow are already loaded into the link below so you can test how it works on mobile:
Your Configured Website: ${demoUrl}

No upfront payment needed — just reply with your logo or a few photos if you want us to finish tailoring it and launch in 3 to 5 days. You can also message me directly on WhatsApp at +234 808 709 8270.

Best regards,

${sender.name}
Growth Team | Veltrix Hub
WhatsApp: https://wa.me/2348087098270
`;

  const htmlText = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
  <p>${greeting}</p>
  <p>${contextLine}</p>
  <p>Your business name, ${city} service area, and WhatsApp inquiry buttons are already configured on the preview link below so you can inspect it immediately:</p>
  <p style="margin: 24px 0;">
    <a href="${trackedDemoUrl}" style="display: inline-block; background-color: #050f2c; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600;">Open ${businessName}'s Configured Site &rarr;</a>
  </p>
  <p>Reply with your logo or real photos if you would like us to plug them in first with zero upfront commitment, or message me on WhatsApp at <a href="https://wa.me/2348087098270" style="color:#2563eb;">+234 808 709 8270</a>.</p>
  <p style="margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
    <strong>${sender.name}</strong><br>
    Growth Team | Veltrix Hub
  </p>
  <img src="${trackingPixelUrl}" width="1" height="1" alt="" style="display:none;width:1px;height:1px;opacity:0;" />
</body>
</html>`;

  return { subject, plainText, htmlText, pitchTrack };
}

/**
 * Generates the Day 7+ polite "Closing the Loop" breakup email (highest-reply final nudge).
 */
export function generateBreakupContent(rawLead, sender = { name: "Kayode | Veltrix Hub" }) {
  const lead = normalizeLead(rawLead);
  const { business_name: businessName, city, niche, email: recipientEmail } = lead;
  const demoUrl = getPersonalizedDemoUrl(lead);
  const nicheLabel = getNicheDisplayLabel(niche);
  const greeting = buildNaturalGreeting(lead);

  const encEmail = encodeURIComponent(recipientEmail);
  const encBiz = encodeURIComponent(businessName);
  const encDemo = encodeURIComponent(demoUrl);

  const trackingPixelUrl = `https://veltrixhub.ng/api/track?email=${encEmail}&biz=${encBiz}&action=open`;
  const trackedDemoUrl = `https://veltrixhub.ng/api/track?email=${encEmail}&biz=${encBiz}&url=${encDemo}&action=click`;

  const subject = `Closing the loop on ${businessName}'s configured website`;

  const plainText = `${greeting}

I haven't heard back after reaching out twice, so I'll assume launching ${businessName}'s upgraded WhatsApp website isn't a priority this month.

I won't follow up further and will free up our ${nicheLabel} spot for ${city}. If things change later, the website we already configured with ${businessName}'s details remains live here anytime:
Your Configured Website: ${demoUrl}

Wishing ${businessName} a strong and profitable quarter ahead.

Best regards,

${sender.name}
Growth Team | Veltrix Hub
WhatsApp: https://wa.me/2348087098270
`;

  const htmlText = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #1e293b; max-width: 600px; margin: 0 auto; padding: 20px;">
  <p>${greeting}</p>
  <p>I haven't heard back after reaching out twice, so I'll assume launching <strong>${businessName}</strong>'s online WhatsApp lead flow isn't a priority right now.</p>
  <p>I won't follow up further and will free up our ${nicheLabel} slot for ${city}. Whenever you're ready in the future, the website preview already configured with <strong>${businessName}</strong>'s details will remain accessible here:</p>
  <p style="margin: 22px 0;">
    <a href="${trackedDemoUrl}" style="display: inline-block; background-color: #050f2c; color: #ffffff; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: 600;">Open ${businessName}'s Site &rarr;</a>
  </p>
  <p>Wishing <strong>${businessName}</strong> a strong and profitable month ahead.</p>
  <p style="margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
    <strong>${sender.name}</strong><br>
    Growth Team | Veltrix Hub | <a href="https://wa.me/2348087098270" style="color:#2563eb;">+234 808 709 8270</a>
  </p>
  <img src="${trackingPixelUrl}" width="1" height="1" alt="" style="display:none;width:1px;height:1px;opacity:0;" />
</body>
</html>`;

  return { subject, plainText, htmlText, pitchTrack: "breakup" };
}

/** Maps legacy discovery industry labels into valid Veltrix Hub demo niche slugs. */
export function normalizeNicheSlug(rawNiche = "") {
  const s = String(rawNiche || "").toLowerCase().trim();
  if (!s) return "fashion";
  if (NICHE_LABELS[s]) return s;
  if (s.includes("fashion") || s.includes("clothing") || s.includes("boutique")) return "fashion";
  if (s.includes("perfume") || s.includes("scent") || s.includes("fragrance")) return "perfumes";
  if (s.includes("phone") || s.includes("gadget") || s.includes("laptop") || s.includes("electronic")) return "tech-gadgets";
  if (s.includes("clean") || s.includes("janitor")) return "cleaning";
  if (s.includes("paint")) return "painting";
  if (s.includes("construct") || s.includes("contract") || s.includes("build")) return "contractor";
  if (s.includes("auto") || s.includes("mechanic") || s.includes("repair")) return "auto-repair";
  if (s.includes("dental") || s.includes("dentist")) return "dental-care";
  if (s.includes("law") || s.includes("legal") || s.includes("attorney")) return "personal-injury";
  if (s.includes("solar") || s.includes("electr") || s.includes("inverter")) return "electrical";
  if (s.includes("pest") || s.includes("fumigat")) return "pest-control";
  return "";
}

/**
 * Formats Nigerian phone strings into WhatsApp E.164 digits (without '+') and display format.
 * Filters strictly for Nigerian mobile network prefixes (070, 080, 081, 090, 091), excluding landlines.
 */
export function formatNigerianWhatsApp(rawPhone = "") {
  const digits = String(rawPhone || "").replace(/\D/g, "");
  let normalized = "";

  if (digits.length === 11 && digits.startsWith("0")) {
    normalized = `234${digits.slice(1)}`;
  } else if (digits.length === 13 && digits.startsWith("234")) {
    normalized = digits;
  } else if (digits.length === 14 && digits.startsWith("2340")) {
    normalized = `234${digits.slice(4)}`;
  } else if (digits.length === 10 && /^[789][01]\d{8}$/.test(digits)) {
    normalized = `234${digits}`;
  } else {
    return null;
  }

  // Validate mobile carrier prefix after 234 (70, 80, 81, 90, 91)
  if (!/^234(70|80|81|90|91)\d{8}$/.test(normalized)) {
    return null;
  }

  const local = normalized.slice(3);
  return {
    waDigits: normalized,
    display: `+234 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`,
  };
}

/** Generates a clean, link-free opening WhatsApp DM (Step 1) tailored for businesses with no website. */
export function generateWhatsAppPitchMessage(rawLead) {
  const lead = normalizeLead(rawLead);
  const nicheSlug = normalizeNicheSlug(lead.niche || lead.industry) || lead.niche || "fashion";
  const nicheLabel = getNicheDisplayLabel(nicheSlug);

  return [
    `Hello ${lead.business_name},`,
    "",
    `I found your ${nicheLabel} business in ${lead.city} on Google Maps and noticed you do not have a website linked yet.`,
    "",
    `I have already configured a mobile website for ${lead.business_name} with your business name, location, and direct WhatsApp contact links so customers can easily reach you.`,
    "",
    `May I send your configured website link so you can inspect it on your phone?`,
    "",
    `Kayode | Veltrix Hub`,
  ].join("\n");
}

/** Generates the Step 2 WhatsApp follow-up containing the personalized demo URL after the prospect replies. */
export function generateWhatsAppFollowUpDemoMessage(rawLead) {
  const lead = normalizeLead(rawLead);
  const demoUrl = getPersonalizedDemoUrl(lead);

  return [
    `Thank you! Here is the website we already configured with ${lead.business_name}'s name, ${lead.city} location, and contact details:`,
    "",
    demoUrl,
    "",
    `Open it on your phone to test how everything looks and works — then share your logo or photos anytime and we will slot them in within 24 hours before you pay anything.`,
  ].join("\n");
}

/** Generates the Step 3 WhatsApp 3-day follow-up reminder message. */
export function generateWhatsApp3DayFollowUpMessage(rawLead) {
  const lead = normalizeLead(rawLead);
  const nicheSlug = normalizeNicheSlug(lead.niche || lead.industry) || lead.niche || "fashion";
  const nicheLabel = getNicheDisplayLabel(nicheSlug);
  const demoUrl = getPersonalizedDemoUrl(lead);

  return [
    `Hello ${lead.business_name},`,
    "",
    `Following up on my note a few days ago — we already configured this website with ${lead.business_name}'s name and ${lead.city} details to help capture more ${nicheLabel} WhatsApp inquiries:`,
    "",
    demoUrl,
    "",
    `Just reply with your logo or photos if you'd like us to update the media within 24 hours with zero upfront payment.`,
    "",
    `Kayode | Veltrix Hub`,
  ].join("\n");
}

/** Generates the Day 7+ polite closing-the-loop WhatsApp breakup message. */
export function generateWhatsAppBreakupMessage(rawLead) {
  const lead = normalizeLead(rawLead);
  const nicheSlug = normalizeNicheSlug(lead.niche || lead.industry) || lead.niche || "fashion";
  const nicheLabel = getNicheDisplayLabel(nicheSlug);
  const demoUrl = getPersonalizedDemoUrl(lead);

  return [
    `Hello ${lead.business_name},`,
    "",
    `Since I haven't heard back, I'll assume launching your configured ${nicheLabel} website isn't a priority this month and won't follow up further.`,
    "",
    `I'm freeing up our ${nicheLabel} slot for ${lead.city}, though the website we already configured for ${lead.business_name} remains live here whenever you're ready:`,
    demoUrl,
    "",
    `Wishing your business great sales ahead!`,
    `Kayode | Veltrix Hub`,
  ].join("\n");
}

/** Generates a cross-channel WhatsApp double-tap DM referencing a pitch sent to their business email. */
export function generateWhatsAppCrossTouchMessage(rawLead) {
  const lead = normalizeLead(rawLead);
  const demoUrl = getPersonalizedDemoUrl(lead);
  return [
    `Hello ${lead.business_name} Team,`,
    "",
    `Kayode from Veltrix Hub here. I just sent a quick mobile audit to your office email (${lead.email}) along with a website preview we already configured for ${lead.business_name} (${lead.city}).`,
    "",
    `We loaded your business name, location, and contact details into the site so you can test it directly on your phone right now:`,
    demoUrl,
    "",
    `Reply here if you'd like us to swap in your logo and real photos in 24 hours before any payment.`,
  ].join("\n");
}

/** Generates an instant context-aware WhatsApp message for hot leads who viewed the demo. */
export function generateWhatsAppHotLeadMessage(rawLead) {
  const lead = normalizeLead(rawLead);
  const demoUrl = getPersonalizedDemoUrl(lead);
  return [
    `Hello ${lead.business_name} Team,`,
    "",
    `Kayode from Veltrix Hub checking in — wanted to make sure the website preview we configured for ${lead.business_name} (${lead.city}) loaded smoothly on your phone:`,
    demoUrl,
    "",
    `What 1 or 2 details or photos would you like us to update first before taking this live this week?`,
  ].join("\n");
}

function buildEncodedWhatsAppUrl(rawLead, messageBuilder) {
  const phoneInfo = formatNigerianWhatsApp(
    rawLead?.whatsapp_number || rawLead?.whatsapp_digits || rawLead?.phone || ""
  );
  if (!phoneInfo) return "";
  return `https://wa.me/${phoneInfo.waDigits}?text=${encodeURIComponent(messageBuilder(rawLead))}`;
}

/** Builds a direct https://wa.me URL pre-filled with the link-free Step 1 permission opener. */
export function buildWhatsAppPitchUrl(rawLead) {
  return buildEncodedWhatsAppUrl(rawLead, generateWhatsAppPitchMessage);
}

/** Builds a direct https://wa.me URL pre-filled with Step 2 (personalized demo URL) for replied prospects. */
export function buildWhatsAppFollowUpUrl(rawLead) {
  return buildEncodedWhatsAppUrl(rawLead, generateWhatsAppFollowUpDemoMessage);
}

/** Builds a direct https://wa.me URL pre-filled with Step 3 (3-day follow-up reminder). */
export function buildWhatsApp3DayFollowUpUrl(rawLead) {
  return buildEncodedWhatsAppUrl(rawLead, generateWhatsApp3DayFollowUpMessage);
}

/** Builds a direct https://wa.me URL pre-filled with the Day 7+ breakup final nudge. */
export function buildWhatsAppBreakupUrl(rawLead) {
  return buildEncodedWhatsAppUrl(rawLead, generateWhatsAppBreakupMessage);
}

/** Builds a cross-channel WhatsApp double-tap URL for email leads that also have a mobile number. */
export function buildWhatsAppCrossTouchUrl(rawLead) {
  return buildEncodedWhatsAppUrl(rawLead, generateWhatsAppCrossTouchMessage);
}

/** Builds a hot-lead WhatsApp strike URL for prospects showing high engagement. */
export function buildWhatsAppHotLeadUrl(rawLead) {
  return buildEncodedWhatsAppUrl(rawLead, generateWhatsAppHotLeadMessage);
}

export const DEAL_STAGES = [
  { id: "contacted", label: "Contacted", defaultValue: 150000 },
  { id: "replied", label: "Replied / Warm", defaultValue: 180000 },
  { id: "proposal_sent", label: "Draft / Proposal Sent", defaultValue: 200000 },
  { id: "negotiating", label: "Negotiating", defaultValue: 250000 },
  { id: "won", label: "Won / Paid", defaultValue: 250000 },
  { id: "lost", label: "Closed / Lost", defaultValue: 0 },
];

export const OBJECTION_PLAYBOOK = [
  {
    id: "price",
    label: "Price Objection",
    prospectSays: "\"How much does it cost?\"",
    objection: "\"How much does it cost?\"",
    angle: "Value-Anchor + Preview Before Balance",
    reply:
      "Great question! For {{biz}}, our complete mobile-ready launch package in {{city}} is between ₦150,000 and ₦250,000 depending on pages and booking features — that includes the website we already configured for you, custom media/logo integration, Google Maps alignment, 1-click WhatsApp quote routing, and live deployment in 3–5 business days.\n\nBest part: send over your logo or 3 photos first so we swap them into your configured site before you commit to payment. Would you prefer our Starter Launch (₦150k) or Full Business Showcase (₦250k)?",
  },
  {
    id: "instagram",
    label: "Uses Instagram / WhatsApp",
    prospectSays: "\"We already get customers on Instagram / WhatsApp.\"",
    objection: "\"We already get customers on Instagram / WhatsApp.\"",
    angle: "Capture Google Searchers + High-Ticket Trust",
    reply:
      "Instagram is great for engagement, and this works alongside it — not instead of it. When high-paying clients in {{city}} search Google for {{niche}} providers, Instagram pages rarely convert as cleanly as an owned website with verified trust cues and instant WhatsApp routing.\n\nThink of the site we configured for {{biz}} as a 24/7 digital office that sends Google searchers straight into your existing WhatsApp.",
  },
  {
    id: "partner",
    label: "Send Proposal / Partner Review",
    prospectSays: "\"Send a proposal / I need to discuss with my partner.\"",
    objection: "\"Send a proposal / I need to discuss with my partner.\"",
    angle: "Micro-Summary + 48-Hour Anchor",
    reply:
      "Completely understood! To make your discussion with your partner easy:\n• Preview ready now: Already configured with {{biz}}'s details for them to inspect live\n• Turnaround: 3–5 business days for final photos, domain & launch\n• Scope: Mobile optimization, Google SEO setup, and 1-click WhatsApp leads\n• Next step: Zero-risk logo/photo swap before payment\n\nI'll check back briefly in 48 hours to answer any questions from your team.",
  },
  {
    id: "budget",
    label: "Budget Tight / Discount Request",
    prospectSays: "\"Budget is tight right now / Can you discount?\"",
    objection: "\"Budget is tight right now / Can you discount?\"",
    angle: "Milestone Split + Starter Scope",
    reply:
      "I hear you — cashflow timing matters. We can finalize the site we configured for {{biz}} on our lean Starter Launch (₦120,000) split into two milestones: 50% after you approve the updated draft with your real logo/photos, and 50% only when the final site goes live on your domain.\n\nThat way you see real value before paying the balance and start generating WhatsApp inquiries immediately.",
  },
  {
    id: "later",
    label: "Not Now / Next Month",
    prospectSays: "\"Not now, maybe next month.\"",
    objection: "\"Not now, maybe next month.\"",
    angle: "Polite Park + Competitor Urgency",
    reply:
      "No problem at all! Let's touch base next month. Your pre-configured preview stays ready whenever you want us to finish it — just keep in mind we only partner with 2–3 competing {{niche}} businesses per district in {{city}}.",
  },
];

/** Replaces {{biz}}, {{city}}, and {{niche}} placeholders inside an objection script for a specific lead. */
export function formatObjectionReply(template = "", rawLead = null) {
  const lead = rawLead ? normalizeLead(rawLead) : { business_name: "your business", city: "your city", niche: "service" };
  const nicheLabel = getNicheDisplayLabel(lead.niche);
  return String(template || "")
    .replace(/\{\{biz\}\}/g, lead.business_name || "your business")
    .replace(/\{\{city\}\}/g, lead.city || "Nigeria")
    .replace(/\{\{niche\}\}/g, nicheLabel || "business");
}

/** Calculates days elapsed since a timestamp string and whether a 3-day follow-up is due. */
export function getFollowUpElapsedInfo(timestampStr, thresholdDays = 3) {
  if (!timestampStr) return { daysAgo: 0, isDue: false, timestampMs: 0 };
  const normalized = String(timestampStr).trim().includes("T")
    ? String(timestampStr).trim()
    : String(timestampStr).trim().replace(" ", "T") + "Z";
  const ms = new Date(normalized).getTime();
  if (Number.isNaN(ms)) return { daysAgo: 0, isDue: false, timestampMs: 0 };
  const diffMs = Math.max(0, Date.now() - ms);
  const daysAgo = Math.floor(diffMs / (24 * 60 * 60 * 1000));
  return {
    daysAgo,
    isDue: diffMs >= thresholdDays * 24 * 60 * 60 * 1000,
    timestampMs: ms,
  };
}

