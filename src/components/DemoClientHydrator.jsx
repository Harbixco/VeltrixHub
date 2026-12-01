import { useRef, useLayoutEffect } from "react";
import { useDemoClient, personalizeClientText, personalizeClientAttribute } from "../utils/demoPersonalization";

const TARGET_ATTRS = ["href", "aria-label", "title", "placeholder"];
const TEXT_CACHE = new WeakMap();
const ORIGINAL_ATTRS = new WeakMap();

function isInsidePreservedBanner(node) {
  const el = node.nodeType === 1 ? node : node.parentElement;
  return Boolean(el && el.closest && el.closest('[data-veltrix-preview-banner="true"]'));
}

function applyPersonalizationToSubtree(rootEl, client) {
  if (!rootEl || !client?.isPersonalized) return;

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

    const updated = personalizeClientText(entry.orig, client);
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
