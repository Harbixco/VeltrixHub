import { useRef, useLayoutEffect } from "react";
import {
  useDemoClient,
  personalizeClientText,
  personalizeClientAttribute,
  getHeaderLogoStyle,
} from "../utils/demoPersonalization";

const TARGET_ATTRS = ["href", "aria-label", "title", "placeholder"];
const TEXT_CACHE = new WeakMap();
const ORIGINAL_ATTRS = new WeakMap();

function isInsidePreservedBanner(node) {
  const el = node.nodeType === 1 ? node : node.parentElement;
  return Boolean(el && el.closest && el.closest('[data-veltrix-preview-banner="true"]'));
}

function isInsideHeaderNav(node) {
  const el = node.nodeType === 1 ? node : node.parentElement;
  return Boolean(el && el.closest && el.closest("header nav, header .nav-links, header .site-nav, header .pf-nav"));
}

function fitHeaderElements(rootEl, client) {
  const logoStyle = getHeaderLogoStyle(client.businessName);
  const headerSelectors = [
    "header .logo-text",
    "header .pf-logo-text",
    "header .brand-text",
    "header .brand-name",
    "header .brand__name",
  ];

  // Collapse split TowingCompany (.brand-text: <strong>VELTRIX</strong><span>TECH</span>)
  rootEl.querySelectorAll(".brand-text").forEach((brandEl) => {
    if (isInsidePreservedBanner(brandEl)) return;
    if (brandEl.dataset.clientBrandApplied === client.businessName) return;
    const strongEl = brandEl.querySelector("strong");
    const siblingSpan = brandEl.querySelector("span");
    if (strongEl && siblingSpan && /tech/i.test(siblingSpan.textContent || "")) {
      strongEl.textContent = client.businessName.toUpperCase();
      siblingSpan.textContent = "";
      siblingSpan.style.display = "none";
      brandEl.dataset.clientBrandApplied = client.businessName;
    }
  });

  // Collapse split Contractor (.brand-name: veltrix<span>tech</span>) & DentalCare (apex<span> dental care</span>)
  // Mutate text nodes & hide suffix span without destroying React child nodes
  rootEl.querySelectorAll(".brand-name").forEach((brandEl) => {
    if (isInsidePreservedBanner(brandEl)) return;
    if (brandEl.dataset.clientBrandApplied === client.businessName) return;
    const rawCombined = (brandEl.textContent || "").trim().toLowerCase();
    if (rawCombined.includes("veltrixtech") || rawCombined.includes("apex dental care")) {
      for (const child of brandEl.childNodes) {
        if (child.nodeType === Node.TEXT_NODE && child.nodeValue.trim()) {
          child.nodeValue = client.businessName;
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          child.textContent = "";
          child.style.display = "none";
        }
      }
      brandEl.dataset.clientBrandApplied = client.businessName;
    }
  });

  if (logoStyle) {
    for (const sel of headerSelectors) {
      rootEl.querySelectorAll(sel).forEach((el) => {
        if (isInsidePreservedBanner(el)) return;
        Object.assign(el.style, logoStyle);
        el.setAttribute("title", client.businessName);
      });
    }

    // Prevent nav links & CTA buttons inside desktop headers from wrapping onto two lines
    rootEl
      .querySelectorAll(
        "header nav a, header nav button, header .nav-link, header .nav-links a, header .primary-nav a, header .nav-actions a, header .nav-cta, header .pf-nav a, header .pf-cta"
      )
      .forEach((el) => {
        if (isInsidePreservedBanner(el)) return;
        el.style.whiteSpace = "nowrap";
      });

    rootEl.querySelectorAll("header nav, header .nav-links, header .primary-nav").forEach((navEl) => {
      if (isInsidePreservedBanner(navEl)) return;
      navEl.style.gap = "clamp(0.75rem, 1.25vw, 1.35rem)";
    });
  }
}

function applyPersonalizationToSubtree(rootEl, client) {
  if (!rootEl || !client?.isPersonalized) return;

  fitHeaderElements(rootEl, client);

  const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
  let textNode;
  while ((textNode = walker.nextNode())) {
    if (isInsidePreservedBanner(textNode)) continue;
    const tag = textNode.parentElement?.tagName;
    if (tag === "SCRIPT" || tag === "STYLE") continue;

    const current = textNode.nodeValue || "";
    let entry = TEXT_CACHE.get(textNode);
    if (!entry || (current !== entry.orig && current !== entry.lastApplied)) {
      entry = { orig: current, lastApplied: current };
      TEXT_CACHE.set(textNode, entry);
    }

    const updated = personalizeClientText(entry.orig, client, {
      inHeaderNav: isInsideHeaderNav(textNode),
    });
    entry.lastApplied = updated;
    if (updated !== current) {
      textNode.nodeValue = updated;
    }
  }

  const elements = [rootEl, ...rootEl.querySelectorAll("*")];
  for (const el of elements) {
    if (isInsidePreservedBanner(el)) continue;
    let attrCache = ORIGINAL_ATTRS.get(el);
    if (!attrCache) {
      attrCache = {};
      ORIGINAL_ATTRS.set(el, attrCache);
    }
    for (const attr of TARGET_ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      const curVal = el.getAttribute(attr);
      if (attrCache[attr] === undefined) {
        attrCache[attr] = curVal;
      }
      const nextVal = personalizeClientAttribute(attr, attrCache[attr], client);
      if (nextVal && nextVal !== curVal) {
        el.setAttribute(attr, nextVal);
      }
    }
  }
}

/**
 * Hydrates rendered demo template DOM & attributes with client-specific business details
 * from URL query params while preserving Veltrix Hub preview control banners.
 */
export default function DemoClientHydrator({ children }) {
  const rootRef = useRef(null);
  const client = useDemoClient();

  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl || !client.isPersonalized) return;

    let rafId = null;
    let applying = false;

    const run = () => {
      if (applying) return;
      applying = true;
      try {
        applyPersonalizationToSubtree(rootEl, client);
      } finally {
        applying = false;
      }
    };

    run();

    const observer = new MutationObserver(() => {
      if (applying) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(run);
    });

    observer.observe(rootEl, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [client]);

  return (
    <div ref={rootRef} className="contents">
      {children}
    </div>
  );
}
