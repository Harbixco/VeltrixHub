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
  "example.org",
  "example.net",
  "domain.com",
  "yourdomain.com",
  "mysite.com",
  "email.com",
  "company.com",
  "sample.com",
  "test.com",
  "website.com",
  "yoursite.com",
  "placeholder.com",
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
  { state: "Lagos", city: "Lagos", districts: ["Lekki", "Ikeja", "Victoria Island", "Yaba", "Surulere", "Ajah", "Ikoyi", "Maryland", "Opebi", "Gbagada", "Festac", "Ogba", "Isolo", "Magodo"] },
  { state: "FCT Abuja", city: "Abuja", districts: ["Wuse", "Wuse II", "Garki", "Maitama", "Jabi", "Gwarinpa", "Asokoro", "Utako", "Central Business District", "Guzape"] },
  { state: "Rivers", city: "Port Harcourt", districts: ["GRA", "Trans Amadi", "Peter Odili", "Rumuola", "Woji", "Rumuokoro", "D-Line"] },
  { state: "Oyo", city: "Ibadan", districts: ["Bodija", "Ring Road", "Dugbe", "Oluyole", "Akobo", "Jericho", "Challenge"] },
  { state: "Ogun", city: "Abeokuta", districts: ["Abeokuta", "Ota", "Sagamu", "Ijebu Ode", "Mowe", "Ibafo"] },
  { state: "Kano", city: "Kano", districts: ["Nassarawa GRA", "Sabon Gari", "Tarauni", "Bompai", "Kano Municipal"] },
  { state: "Enugu", city: "Enugu", districts: ["Independence Layout", "New Haven", "GRA", "Ogui", "Achara Layout"] },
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
    "your-name@",
    "yourname@",
    "you@company",
    "you@email",
    "name@email",
    "name@company",
    "email@company",
    "email@domain",
    "info@domain",
    "info@example",
    "info@yoursite",
    "user@domain",
    "john@doe",
    "johndoe@",
    "janedoe@",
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

/** Decodes Cloudflare XOR hex-obfuscated email strings (`data-cfemail` or `/cdn-cgi/l/email-protection#...`). */
export function decodeCfEmail(encodedHex = "") {
  const hex = String(encodedHex || "").trim();
  if (!/^[0-9a-f]{4,}$/i.test(hex)) return "";
  try {
    const key = parseInt(hex.slice(0, 2), 16);
    let out = "";
    for (let i = 2; i < hex.length; i += 2) {
      out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ key);
    }
    return out;
  } catch {
    return "";
  }
}

/** Extracts cleaned, non-placeholder business emails from HTML, including mailto links and Cloudflare-obfuscated emails. */
export function extractEmailsFromHtml(html = "") {
  if (!html || typeof html !== "string") return [];
  const found = new Set();

  for (const m of html.matchAll(/data-cfemail=["']([0-9a-f]{4,})["']/gi)) {
    const clean = cleanEmail(decodeCfEmail(m[1]));
    if (clean) found.add(clean);
  }
  for (const m of html.matchAll(/\/cdn-cgi\/l\/email-protection#([0-9a-f]{4,})/gi)) {
    const clean = cleanEmail(decodeCfEmail(m[1]));
    if (clean) found.add(clean);
  }

  const normalizedHtml = html
    .replace(/&#0*64;|&#x0*40;|&commat;/gi, "@")
    .replace(/&#0*46;|&#x0*2e;/gi, ".")
    .replace(/\[\s*at\s*\]|\(\s*at\s*\)/gi, "@")
    .replace(/\[\s*dot\s*\]|\(\s*dot\s*\)/gi, ".");

  const mailtos = normalizedHtml.match(/mailto:([a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)/gi) || [];
  for (const m of mailtos) {
    const clean = cleanEmail(m);
    if (clean) found.add(clean);
  }

  const bareMatches = normalizedHtml.match(/[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+/g) || [];
  for (const e of bareMatches) {
    const clean = cleanEmail(e);
    if (clean) found.add(clean);
  }

  return Array.from(found);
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

/** Builds a clean short personalized preview URL (?ref=<id>) with query fallback when no ObjectId exists. */
export function getPersonalizedDemoUrl(rawLead = {}, options = {}) {
  const lead = rawLead && rawLead.business_name ? rawLead : normalizeLead(rawLead);
  const rawBaseUrl =
    lead.demo_url && (lead.demo_url.startsWith("http://") || lead.demo_url.startsWith("https://"))
      ? lead.demo_url.trim()
      : `https://veltrixhub.ng/${(lead.niche || "painting").toLowerCase().trim()}`;
  const baseUrl = rawBaseUrl.replace(/\/personal-injury(?=\/?(?:\?|#|$))/i, "/law-firm");
  const refId = String(lead._id || lead.id || rawLead?._id || rawLead?.id || "").trim();
  const isMongoId = /^[a-f0-9]{24}$/i.test(refId);

  try {
    const u = new URL(baseUrl);
    if (/\/personal-injury\/?$/i.test(u.pathname)) {
      u.pathname = u.pathname.replace(/\/personal-injury\/?$/i, "/law-firm");
    }
    if (isMongoId && !options.forceFullParams) {
      u.searchParams.set("ref", refId);
      if (options.preview) {
        u.searchParams.set("preview", "1");
      }
      return u.toString();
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
    if (options.preview) {
      u.searchParams.set("preview", "1");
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
  const ratingVal = Number(lead.rating || 0);
  const ratingIntro =
    ratingVal >= 4.0
      ? `Saw ${lead.business_name}'s ${ratingVal.toFixed(1)}★ rating in ${city} — `
      : "";

  if (reasons.length > 0) {
    const formatted = reasons.map(translateAuditReasonToOutcome).join(", and ");
    return `${ratingIntro}while checking your site, we noticed ${formatted}.`;
  }

  if (lead.website_url) {
    return `${ratingIntro}while checking ${lead.business_name}'s site, I spotted an easy way to capture more mobile WhatsApp inquiries in ${city}.`;
  }

  return `${ratingIntro}many ${nicheLabel} firms in ${city} lose mobile buyers when pages load slowly or skip 1-tap WhatsApp chat.`;
}

/**
 * Generates Dual-Track personalized plain-text and HTML pitch copy with tracking links.
 * Touch 1 stays concise (~95-115 words) for higher inbox placement and reply rates.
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
      `Quick website preview for ${businessName}`,
      `${businessName} (${city}) — mobile preview ready`,
      `Quick WhatsApp conversion idea for ${businessName}`,
      `Upgraded mobile preview for ${businessName}`,
    ];
    const subject = subjects[(recipientEmail.length + businessName.length) % subjects.length];
    const observation = buildAuditObservation(lead, nicheLabel, city);

    const plainText = `${greeting}

${observation}

I configured a fast mobile preview with ${businessName}'s name, ${city} area, and 1-tap WhatsApp quote routing so you can compare it with your current site:
${demoUrl}

Reply with your logo or 2–3 photos and we will plug them in within 24 hours — zero payment until you inspect and approve the draft.

Best regards,
${sender.name}
Veltrix Hub | WhatsApp: +234 808 709 8270
`;

    const htmlText = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.65; color: #1e293b; max-width: 580px; margin: 0 auto; padding: 18px;">
  <p>${greeting}</p>
  <p>${observation}</p>
  <p>I configured a fast mobile preview with <strong>${businessName}</strong>'s name, ${city} area, and 1-tap WhatsApp quote routing:</p>
  <p style="margin: 18px 0;">
    <a href="${trackedDemoUrl}" style="display: inline-block; background-color: #050f2c; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 600;">Inspect ${businessName}'s Preview &rarr;</a>
  </p>
  <p>Reply with your logo or 2–3 real photos and we will plug them in within 24 hours — <strong>zero payment</strong> until you inspect and approve the draft.</p>
  <p style="margin-top: 24px; border-top: 1px solid #e2e8f0; padding-top: 14px; font-size: 14px;">
    <strong>${sender.name}</strong><br>
    Veltrix Hub &bull; <a href="https://wa.me/2348087098270" style="color: #2563eb;">WhatsApp: +234 808 709 8270</a>
  </p>
  <img src="${trackingPixelUrl}" width="1" height="1" alt="" style="display:none;width:1px;height:1px;max-height:1px;max-width:1px;opacity:0;border:none;outline:none;" />
</body>
</html>`;

    return { subject, plainText, htmlText, pitchTrack, observation };
  }

  // Track 2: no_website (SMEs with verified Gmail/Yahoo and no active website)
  const subjects = [
    `Quick site preview for ${businessName} (${city})`,
    `Helping Google searchers in ${city} reach ${businessName}`,
    `${businessName} — mobile WhatsApp site preview`,
    `Configured a sample site for ${businessName}`,
  ];
  const subject = subjects[(recipientEmail.length + businessName.length) % subjects.length];
  const ratingVal = Number(lead.rating || 0);
  const ratingLine =
    ratingVal >= 4.0
      ? `Saw ${businessName}'s ${ratingVal.toFixed(1)}★ Google listing in ${city} — `
      : `Buyers in ${city} search Google before choosing a ${nicheLabel} provider, and `;
  const observation = `${ratingLine}without a fast website linked to your WhatsApp, local searchers often message a competitor instead.`;

  const plainText = `${greeting}

${observation}

I configured a mobile preview with ${businessName}'s name, ${city} location, and 1-tap WhatsApp buttons so you can test it on your phone:
${demoUrl}

Reply with your logo or Instagram handle and we will plug in your real photos within 24 hours — zero payment until you inspect and approve the draft.

Best regards,
${sender.name}
Veltrix Hub | WhatsApp: +234 808 709 8270
`;

  const htmlText = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.65; color: #1e293b; max-width: 580px; margin: 0 auto; padding: 18px;">
  <p>${greeting}</p>
  <p>${observation}</p>
  <p>I configured a ready-to-test mobile preview with <strong>${businessName}</strong>'s name, ${city} details, and 1-tap WhatsApp inquiry buttons:</p>
  <p style="margin: 18px 0;">
    <a href="${trackedDemoUrl}" style="display: inline-block; background-color: #050f2c; color: #ffffff; padding: 10px 20px; border-radius: 6px; text-decoration: none; font-weight: 600;">Inspect ${businessName}'s Preview &rarr;</a>
  </p>
  <p>Reply with your logo or Instagram handle and we will plug in your real photos within 24 hours — <strong>zero payment</strong> until you inspect and approve the draft.</p>
  <p style="margin-top: 24px; border-top: 1px solid #e2e8f0; padding-top: 14px; font-size: 14px;">
    <strong>${sender.name}</strong><br>
    Veltrix Hub &bull; <a href="https://wa.me/2348087098270" style="color: #2563eb;">WhatsApp: +234 808 709 8270</a>
  </p>
  <img src="${trackingPixelUrl}" width="1" height="1" alt="" style="display:none;width:1px;height:1px;max-height:1px;max-width:1px;opacity:0;border:none;outline:none;" />
</body>
</html>`;

  return { subject, plainText, htmlText, pitchTrack, observation };
}

/**
 * Generates track-aware 3-day follow-up email copy with clear deliverables, 3-5 day launch & milestone split.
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
      ? `Re: ${businessName}'s mobile upgrade preview`
      : `Re: ${businessName}'s configured website (${city})`;

  const contextLine =
    pitchTrack === "outdated_website"
      ? `Following up briefly on the mobile upgrade preview we configured for ${businessName} in ${city}.`
      : `Following up briefly on the mobile website preview we configured for ${businessName} in ${city}.`;

  const plainText = `${greeting}

${contextLine}

${businessName}'s name, ${city} area, and direct WhatsApp lead routing are ready to test here:
${demoUrl}

Full launch packages start from ₦150,000 (domain alignment, SSL, fast mobile speed, and 1-tap WhatsApp quote routing in 3–5 business days) — with ₦0 upfront until we plug in your real logo/photos and you approve the updated draft.

Reply with your logo or a few photos if you want us to tailor it first, or message me directly on WhatsApp at +234 808 709 8270.

Best regards,

${sender.name}
Veltrix Hub | WhatsApp: https://wa.me/2348087098270
`;

  const htmlText = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.65; color: #1e293b; max-width: 580px; margin: 0 auto; padding: 18px;">
  <p>${greeting}</p>
  <p>${contextLine}</p>
  <p>Your business name, ${city} service area, and 1-tap WhatsApp routing are already loaded on the preview link below:</p>
  <p style="margin: 20px 0;">
    <a href="${trackedDemoUrl}" style="display: inline-block; background-color: #050f2c; color: #ffffff; padding: 11px 22px; border-radius: 6px; text-decoration: none; font-weight: 600;">Open ${businessName}'s Preview &rarr;</a>
  </p>
  <p>Complete launch packages start from <strong>&#8358;150,000</strong> (SSL, Google Business alignment, mobile optimization, and WhatsApp lead routing live in 3–5 days), with <strong>&#8358;0 upfront</strong> until we swap in your real photos and you approve the draft.</p>
  <p>Reply with your logo/photos or message me on WhatsApp at <a href="https://wa.me/2348087098270" style="color:#2563eb;">+234 808 709 8270</a>.</p>
  <p style="margin-top: 24px; border-top: 1px solid #e2e8f0; padding-top: 14px; font-size: 14px;">
    <strong>${sender.name}</strong><br>
    Veltrix Hub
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

/** Generates a rotated, link-free opening WhatsApp DM (Step 1) focused on local search demand. */
export function generateWhatsAppPitchMessage(rawLead) {
  const lead = normalizeLead(rawLead);
  const nicheSlug = normalizeNicheSlug(lead.niche || lead.industry) || lead.niche || "fashion";
  const nicheLabel = getNicheDisplayLabel(nicheSlug);
  const seedStr = String(lead.whatsapp_digits || lead.business_name || "");
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const variant = hash % 4;

  if (variant === 1) {
    return [
      `Hello ${lead.business_name} team,`,
      "",
      `Kayode from Veltrix Hub here. When buyers in ${lead.city} search Google for ${nicheLabel}, businesses with fast mobile sites capture those calls and WhatsApp chats before social pages show up.`,
      "",
      `I mocked up a quick sample website with ${lead.business_name}'s name and WhatsApp button already loaded so you can see how it works on your phone.`,
      "",
      `May I drop the preview link here for you to check for 30 seconds?`,
    ].join("\n");
  }

  if (variant === 2) {
    return [
      `Hi ${lead.business_name},`,
      "",
      `I checked your Google Maps listing in ${lead.city} and saw you don't have an owned website linked yet for ${nicheLabel} inquiries.`,
      "",
      `We pre-configured a mobile preview tailored for ${lead.business_name} with 1-tap WhatsApp quote routing so Google searchers reach you directly.`,
      "",
      `Can I send the preview link here so you inspect it? Zero obligation.`,
      "",
      `Kayode | Veltrix Hub`,
    ].join("\n");
  }

  if (variant === 3) {
    return [
      `Good day ${lead.business_name},`,
      "",
      `I noticed your ${nicheLabel} business in ${lead.city} doesn't have a website connected on Google Maps yet, meaning local Google searchers often message competitors instead.`,
      "",
      `I already set up a live mobile preview with ${lead.business_name}'s details and direct WhatsApp links so you can test it right away.`,
      "",
      `Would you like me to share the link here?`,
      "",
      `Kayode | Veltrix Hub`,
    ].join("\n");
  }

  return [
    `Hello ${lead.business_name},`,
    "",
    `I found your ${nicheLabel} business in ${lead.city} on Google Maps and noticed you do not have a website linked yet.`,
    "",
    `I have already configured a mobile website for ${lead.business_name} with your business name, location, and direct WhatsApp contact links so customers searching Google in ${lead.city} can reach you in one tap.`,
    "",
    `May I send your configured preview link so you can inspect it on your phone?`,
    "",
    `Kayode | Veltrix Hub`,
  ].join("\n");
}

/** Generates the Step 2 WhatsApp follow-up containing the personalized demo URL after the prospect replies. */
export function generateWhatsAppFollowUpDemoMessage(rawLead) {
  const lead = normalizeLead(rawLead);
  const demoUrl = getPersonalizedDemoUrl(lead);

  return [
    `Thank you! Here is the mobile website we already configured with ${lead.business_name}'s name, ${lead.city} location, and 1-tap WhatsApp routing:`,
    "",
    demoUrl,
    "",
    `Open it on your phone to test how everything looks — send your logo or 2–3 photos anytime and we will slot them in within 24 hours before you pay anything.`,
  ].join("\n");
}

/** Generates the Step 3 WhatsApp 3-day follow-up reminder message with timeline & price anchor. */
export function generateWhatsApp3DayFollowUpMessage(rawLead) {
  const lead = normalizeLead(rawLead);
  const nicheSlug = normalizeNicheSlug(lead.niche || lead.industry) || lead.niche || "fashion";
  const nicheLabel = getNicheDisplayLabel(nicheSlug);
  const demoUrl = getPersonalizedDemoUrl(lead);

  return [
    `Hello ${lead.business_name},`,
    "",
    `Following up on my note a few days ago — your configured ${nicheLabel} preview for ${lead.city} is still live here so you can test how customers reach your WhatsApp directly:`,
    "",
    demoUrl,
    "",
    `Full launch packages start from ₦150k (live in 3–5 days with your domain, Google Maps link-up & WhatsApp routing) and you pay ₦0 upfront until we plug in your logo/photos and you approve the draft.`,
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

/** Returns true when a WhatsApp contact has already been messaged via WhatsApp. */
export function isWhatsappSentLead(lead) {
  if (!lead) return false;
  const st = String(lead.status || "").toLowerCase().trim();
  return (
    st === "whatsapp_sent" ||
    st === "whatsapp_followup_sent" ||
    st === "whatsapp_breakup_sent" ||
    st === "whatsapp_replied" ||
    Boolean(lead.whatsapp_sent_at)
  );
}

/** Matches a WhatsApp lead against a search query across business, location, niche, and phone formats. */
export function matchesWhatsappLeadSearch(lead, rawQuery = "") {
  if (!lead) return false;
  const q = String(rawQuery || "").trim().toLowerCase();
  if (!q) return true;

  const textFields = [
    lead.business_name,
    lead.businessName,
    lead.contact_name,
    lead.city,
    lead.state,
    lead.address,
    lead.niche,
    String(lead.niche || "").replace(/-/g, " "),
    lead.whatsapp_number,
    lead.phone,
    lead.whatsapp_digits,
  ];
  if (textFields.some((val) => String(val || "").toLowerCase().includes(q))) {
    return true;
  }

  const qDigits = q.replace(/\D/g, "");
  const hasLetters = /[a-z]/i.test(q);
  if (qDigits.length > 0 && (!hasLetters || qDigits.length >= 4)) {
    const waDigits = String(lead.whatsapp_digits || "").replace(/\D/g, "");
    const phoneDigits = String(lead.whatsapp_number || lead.phone || "").replace(/\D/g, "");
    const localWaDigits = waDigits.startsWith("234") && waDigits.length === 13 ? `0${waDigits.slice(3)}` : "";
    const qAltDigits = qDigits.startsWith("0") && qDigits.length >= 2 ? `234${qDigits.slice(1)}` : "";
    if (
      (waDigits && waDigits.includes(qDigits)) ||
      (phoneDigits && phoneDigits.includes(qDigits)) ||
      (localWaDigits && localWaDigits.includes(qDigits)) ||
      (qAltDigits && waDigits.includes(qAltDigits))
    ) {
      return true;
    }
  }

  return false;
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

