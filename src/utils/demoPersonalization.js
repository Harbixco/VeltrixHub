import { useMemo, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const SESSION_KEY = "veltrix_demo_client_v1";
const CLIENT_UPDATED_EVENT = "veltrix-demo-client-updated";
const trackedVisitKeys = new Set();

function toWaDigits(phone) {
  let digits = String(phone || "").replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0") && digits.length === 11) {
    digits = `234${digits.slice(1)}`;
  }
  if (/^[789][01]\d{8}$/.test(digits)) {
    digits = `234${digits}`;
  }
  if (digits.length >= 10 && digits.length <= 15) {
    return digits;
  }
  return "";
}

function formatDisplayPhone(rawPhone, waDigits) {
  if (waDigits && waDigits.startsWith("234") && waDigits.length === 13) {
    return `+234 ${waDigits.slice(3, 6)} ${waDigits.slice(6, 9)} ${waDigits.slice(9, 13)}`;
  }
  return String(rawPhone || "").trim();
}

function buildBusinessSlug(businessName) {
  const slug = String(businessName || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 24);
  return slug || "business";
}

/**
 * Resolves the active personalized client profile from URL parameters (?ref=<id> or ?biz=&city=&phone=&email=)
 * with sessionStorage fallback for multi-route sub-pages and short-ref hydration.
 */
export function getDemoClientConfig(pathname = "", search = "") {
  const params = new URLSearchParams(search || "");
  const ref = (params.get("ref") || "").trim();
  let biz = (params.get("biz") || "").trim();
  let city = (params.get("city") || "").trim();
  let phone = (params.get("phone") || "").trim();
  let email = (params.get("email") || "").trim();

  const lowPath = String(pathname || "").toLowerCase();
  const isPersistentDemoRoute =
    lowPath.startsWith("/tech-gadgets/") ||
    lowPath.startsWith("/demos/tech-gadgets/") ||
    lowPath === "/law-firm" ||
    lowPath.startsWith("/law-firm/") ||
    lowPath.startsWith("/demos/law-firm/");

  if (typeof window !== "undefined" && window.sessionStorage) {
    try {
      if (biz) {
        window.sessionStorage.setItem(
          SESSION_KEY,
          JSON.stringify({ ref, biz, city, phone, email, pathPrefix: lowPath.split("/")[1] || "" })
        );
      } else if (ref || isPersistentDemoRoute) {
        const cached = JSON.parse(window.sessionStorage.getItem(SESSION_KEY) || "null");
        if (
          cached &&
          cached.biz &&
          ((ref && cached.ref === ref) || (!ref && (!cached.pathPrefix || lowPath.includes(cached.pathPrefix))))
        ) {
          biz = cached.biz;
          city = cached.city || "";
          phone = cached.phone || "";
          email = cached.email || "";
        }
      } else if (!lowPath.includes("tech-gadgets") && !lowPath.includes("law-firm")) {
        window.sessionStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }

  if (!biz) {
    return {
      isPersonalized: false,
      ref,
      businessName: "",
      city: "",
      waDigits: "",
      displayPhone: "",
      displayEmail: "",
      domain: "",
      locationLabel: "",
    };
  }

  const slug = buildBusinessSlug(biz);
  const waDigits = toWaDigits(phone);
  const displayPhone = formatDisplayPhone(phone, waDigits) || `+234 (${biz.slice(0, 14)} Line)`;
  const displayEmail = email || `info@${slug}.ng`;
  const domain = `${slug}.ng`;
  const locationLabel = city ? `${city} & Surrounding Areas` : "Across Nigeria";

  return {
    isPersonalized: true,
    ref,
    businessName: biz,
    city,
    waDigits,
    displayPhone,
    displayEmail,
    domain,
    locationLabel,
  };
}

/** React hook returning the active personalized client profile, hydrating short ?ref= links and tracking visits. */
export function useDemoClient() {
  const location = useLocation();
  const [hydrationVersion, setHydrationVersion] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onUpdated = () => setHydrationVersion((v) => v + 1);
    window.addEventListener(CLIENT_UPDATED_EVENT, onUpdated);
    return () => window.removeEventListener(CLIENT_UPDATED_EVENT, onUpdated);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(location.search || "");
    const ref = (params.get("ref") || "").trim();
    const biz = (params.get("biz") || "").trim();
    const phone = (params.get("phone") || "").trim();
    const email = (params.get("email") || "").trim();
    const preview = (params.get("preview") || "").trim();
    const src = (params.get("src") || "").trim();

    if (!ref && !biz) return;
    const visitKey = `${ref}|${biz}|${phone}|${email}|${preview}|${src}`;
    if (trackedVisitKeys.has(visitKey)) return;
    trackedVisitKeys.add(visitKey);

    const apiParams = new URLSearchParams({ action: "preview" });
    if (ref) apiParams.set("ref", ref);
    if (biz) apiParams.set("biz", biz);
    if (phone) apiParams.set("phone", phone);
    if (email) apiParams.set("email", email);
    if (preview) apiParams.set("preview", preview);
    if (src) apiParams.set("src", src);
    else apiParams.set("ch", "wa");

    fetch(`/api/track?${apiParams.toString()}`, { keepalive: true })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data?.success || !data?.biz) return;
        const pathPrefix = String(location.pathname || "").toLowerCase().split("/")[1] || "";
        try {
          window.sessionStorage.setItem(
            SESSION_KEY,
            JSON.stringify({
              ref,
              biz: data.biz,
              city: data.city || "",
              phone: data.phone || "",
              email: data.email || "",
              pathPrefix,
            })
          );
        } catch {
          // Ignore storage error
        }
        window.dispatchEvent(new CustomEvent(CLIENT_UPDATED_EVENT));
      })
      .catch(() => {
        // Silent hydration fallback
      });
  }, [location.pathname, location.search]);

  return useMemo(
    () => getDemoClientConfig(location.pathname, location.search),
    [location.pathname, location.search, hydrationVersion]
  );
}

const COMPOUND_BRAND_RE =
  /Veltrix\s+Hub\s+(?:Precision\s+Auto\s+Care(?:\s+demo)?|Auto\s+Repair|Auto\s+Care|Auto|Cleaning\s+Services|Cleaning|General\s+Contractor\s*&\s*Construction|Construction|Dental|Electrical\s+Contractors|Electrical|Flooring\s*&\s*Refinishing|Flooring\s+Specialists|Flooring\s+Project|Flooring|Landscaping\s*&\s*Grounds\s+Care|Landscaping\s*&\s*Outdoor\s+Living|Landscaping\s+Project|Landscaping|Locksmith\s*&\s*Security\s+Services|Master\s+Locksmiths|Locksmith\s+Project|Locksmith|Painting\s+Contractors|Painting|Personal\s+Injury\s+Counsel|Pest\s+Control\s*&\s*Extermination|Defense|Protocol|Pressure\s+Washing\s*&\s*Exterior\s+Cleaning|Pressure|Towing\s*&\s*Roadside\s+Assistance|Towing|Professional\s+Tree\s+Removal\s*&\s*Care|Tree\s+Care|Demo\s+Template|Demo|Main\s+Platform|Main\s+Site|Dispatch|WhatsApp)/gi;

/** Returns responsive font-size token for long business names inside compact navbars. */
export function getHeaderLogoStyle(businessName = "") {
  const len = String(businessName || "").trim().length;
  if (len <= 16) return null;
  if (len <= 22) {
    return { fontSize: "15px", letterSpacing: "-0.02em", whiteSpace: "nowrap", lineHeight: "1.15" };
  }
  if (len <= 30) {
    return { fontSize: "13px", letterSpacing: "-0.02em", whiteSpace: "nowrap", lineHeight: "1.15" };
  }
  if (len <= 40) {
    return {
      fontSize: "11.5px",
      letterSpacing: "-0.025em",
      whiteSpace: "nowrap",
      lineHeight: "1.15",
      maxWidth: "245px",
      overflow: "hidden",
      textOverflow: "ellipsis",
      display: "inline-block",
    };
  }
  return {
    fontSize: "10.5px",
    letterSpacing: "-0.025em",
    whiteSpace: "nowrap",
    lineHeight: "1.15",
    maxWidth: "235px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "inline-block",
  };
}

/** Concise label for "Why <Brand>" nav items when full company name would crowd the header. */
export function getCompactWhyLabel(businessName = "") {
  const clean = String(businessName || "").trim();
  if (!clean || clean.length <= 16) return `Why ${clean || "Us"}`;
  return "Why Us";
}

/**
 * Replaces hardcoded demo agency placeholders in text nodes with the prospect's real details.
 * Ordered longest-first so niche nouns do not double up with client business names.
 */
export function personalizeClientText(rawText, client, options = {}) {
  if (!rawText || !client?.isPersonalized) return rawText;
  let text = String(rawText);
  const { businessName, city, displayEmail, displayPhone, domain } = client;
  const inHeaderNav = Boolean(options.inHeaderNav);

  text = text.replace(/(?:info@veltrixhub\.ng(?:\s+Hubhq\.com)?|officialveltrixhub@gmail\.com)/gi, displayEmail);
  text = text.replace(
    /Concept website only\s*[—–-]\s*Veltrix Hub is not an operating[^.]*\./gi,
    `Official digital preview tailored for ${businessName}${city ? ` (${city})` : ""}.`
  );
  text = text.replace(/Demo site engineered by Veltrix Hub\.?/gi, `Prepared for ${businessName}.`);
  text = text.replace(
    /Veltrix Hub is an elite American/gi,
    `${businessName} is a trusted${city ? ` ${city}` : " Nigerian"}`
  );
  text = text.replace(
    /Sample healthcare website template created by Veltrix Hub\.?/gi,
    `Official dental & patient portal tailored for ${businessName}${city ? ` (${city})` : ""}.`
  );
  text = text.replace(/About Veltrix Hub Construction/gi, `About ${businessName}`);
  text = text.replace(/Why Homeowners Choose Veltrix Hub Construction/gi, `Why Homeowners Choose ${businessName}`);
  text = text.replace(/Why Drivers Choose Veltrix Hub Auto/gi, inHeaderNav && businessName.length > 16 ? "Why Choose Us" : `Why Drivers Choose ${businessName}`);
  text = text.replace(
    /Why Veltrix Hub/gi,
    inHeaderNav ? getCompactWhyLabel(businessName) : `Why ${businessName}`
  );
  text = text.replace(/Veltrix Hub creates professional websites[^.]*\./gi, `${businessName} delivers reliable service across ${city || "Nigeria"}.`);

  text = text.replace(/Sterling Chambers/gi, businessName);
  text = text.replace(/ProFlow Plumbing Services|ProFlow Plumbing|ProFlow/gi, businessName);
  text = text.replace(/Atelier Veltrix/gi, businessName);
  text = text.replace(/AuraScents Parfumerie|AuraScents/gi, businessName);
  text = text.replace(/apex\s+dental\s+care/gi, businessName);
  text = text.replace(/\bVELTRIX\s*TECH\b|\bveltrixtech\b/gi, businessName);
  text = text.replace(/MobileX/gi, businessName);

  text = text.replace(COMPOUND_BRAND_RE, businessName);
  text = text.replace(/\bVELTRIX HUB\b/g, businessName.toUpperCase());
  text = text.replace(/\bVeltrix Hub\b/gi, businessName);
  text = text.replace(/veltrixhub\.ng/gi, domain);

  text = text.replace(
    /\+?234\s*\(?0?\)?\s*808\s*(?:709\s*8270|662\s*4539)|\+2348087098270/g,
    displayPhone
  );

  if (city) {
    text = text.replace(
      /Metro Area & Surrounding Communities|Metro Area & Surrounding Cities|Greater Metro Area|Downtown Metropolitan District|Metro District, Suite 100|Plot 12 Victoria Island|Plot 14 Admirality Way, Lekki Phase 1|Computer Village, 12 Otigba St, Ikeja, Lagos|Plot 12 Adeola Odeku Street, Victoria Island, Lagos|12 Adeola Odeku Street, Victoria Island, Lagos, Nigeria|Victoria Island Legal Chambers|Victoria Island, Lagos & Maitama, FCT Abuja/gi,
      `${city} & Surrounding Areas`
    );
  }

  return text;
}

/**
 * Rewrites interactive href/aria/placeholder/title attributes inside the demo template
 * so WhatsApp, tel:, and mailto: CTAs route directly to the client's details.
 */
export function personalizeClientAttribute(attrName, rawValue, client) {
  if (!rawValue || !client?.isPersonalized) return rawValue;
  const val = String(rawValue);

  if (attrName === "href") {
    if (/wa\.me\/2348087098270/i.test(val)) {
      const targetDigits = client.waDigits || "2348087098270";
      const inquiryMsg = encodeURIComponent(
        `Hello ${client.businessName}, I would like to inquire about your services.`
      );
      return `https://wa.me/${targetDigits}?text=${inquiryMsg}`;
    }
    if (/^tel:\+?2348087098270/i.test(val) && client.waDigits) {
      return `tel:+${client.waDigits}`;
    }
    if (/^mailto:info@veltrixhub\.ng/i.test(val)) {
      return `mailto:${client.displayEmail}`;
    }
    return val;
  }

  return personalizeClientText(val, client);
}
