import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { useDemoClient } from "../utils/demoPersonalization";

const ECOMMERCE_DEMO_PREFIXES = [
  "/fashion",
  "/boutique",
  "/cosmetics",
  "/perfumes",
  "/perfume",
  "/fragrances",
  "/scents",
  "/tech-gadgets",
  "/gadgets",
  "/demos/fashion",
  "/demos/boutique",
  "/demos/cosmetics",
  "/demos/perfumes",
  "/demos/perfume",
  "/demos/fragrances",
  "/demos/scents",
  "/demos/tech-gadgets",
];

/**
 * Displays a personalized preview bar for e-commerce demo templates when visited with ?biz=&city=
 * (the other 15 service demos display personalization inside DemoTopBar).
 */
export default function DemoPersonalizationBanner() {
  const location = useLocation();
  const client = useDemoClient();
  const customBiz = client.businessName;
  const customCity = client.city;

  const lowPath = location.pathname.toLowerCase();
  const isEcommerceDemo = ECOMMERCE_DEMO_PREFIXES.some(
    (p) => lowPath === p || lowPath.startsWith(p + "/")
  );

  useEffect(() => {
    if (customBiz && isEcommerceDemo && typeof document !== "undefined") {
      document.title = `${customBiz}${customCity ? ` (${customCity})` : ""} — Storefront Preview | Veltrix Hub`;
    }
  }, [customBiz, customCity, isEcommerceDemo]);

  if (!customBiz || !isEcommerceDemo) return null;

  const waMsg = encodeURIComponent(
    `Hello Veltrix Hub, I reviewed the custom storefront preview prepared for ${customBiz}${customCity ? ` (${customCity})` : ""} and want to launch it for our business.`
  );

  return (
    <aside
      data-veltrix-preview-banner="true"
      className="sticky top-0 left-0 right-0 z-[999999] bg-[#050f2c] text-white border-b border-cyan-900/60 px-3 sm:px-6 py-2.5 shadow-lg"
      role="banner"
      aria-label="Personalized Storefront Preview Banner"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-300 min-w-0 truncate">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="truncate">
            Prepared Exclusively for <strong className="text-white font-semibold">{customBiz}</strong>
            {customCity ? <span className="text-cyan-300"> ({customCity})</span> : null}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden md:inline-flex items-center px-2.5 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-[11px] font-medium text-slate-200">
            &#8358;0 Upfront Until Draft Approved &bull; 3&ndash;5 Day Launch
          </span>
          <a
            href={`https://wa.me/2348087098270?text=${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs shadow-md transition-all duration-200 shrink-0"
          >
            <FaWhatsapp className="w-4 h-4 text-white" />
            <span>Claim &amp; Customize</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
