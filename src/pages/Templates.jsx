import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  HardHat,
  Droplets,
  Wrench,
  Stethoscope,
  Scale,
  Paintbrush,
  Sparkles,
  SunMedium,
  ShieldAlert,
  Truck,
  Trees,
  Layers,
  Compass,
  KeyRound,
  Shirt,
  Flame,
  Smartphone,
  Search,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Filter,
  Check,
  Eye,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import PageTransition from "../components/PageTransition";
import SEO from "../components/SEO";

const CATEGORIES = [
  "All",
  "Contractors & Services",
  "Automotive & Transport",
  "Healthcare & Medical",
  "Legal & Corporate",
  "E-Commerce & Retail",
];

const TEMPLATES = [
  {
    id: "contractor",
    title: "Building & General Contracting",
    category: "Contractors & Services",
    path: "/contractor",
    icon: HardHat,
    accent: "#f59e0b",
    badge: "High-Ticket Construction",
    tagline: "Built for civil engineering, commercial contractors, and builders.",
    description:
      "Structured with CAC verification badges, verified project milestone galleries, and direct WhatsApp quote dispatch for corporate bids.",
    features: [
      "CAC Registration & Credibility Proof",
      "Interactive Project Portfolio",
      "WhatsApp Instant Quote Dispatch",
    ],
  },
  {
    id: "plumbing",
    title: "Professional Plumbing Services",
    category: "Contractors & Services",
    path: "/plumbing-services",
    icon: Droplets,
    accent: "#0ea5e9",
    badge: "24/7 Emergency Dispatch",
    tagline: "Emergency call-out architecture for residential & commercial plumbing.",
    description:
      "Engineered for high-intent emergency mobile searches with one-touch phone dispatch, visual diagnostic galleries, and transparent pricing.",
    features: [
      "Instant 1-Touch Emergency Call",
      "Visual Pipe Diagnostic Breakdowns",
      "Interactive Service FAQ Matrix",
    ],
  },
  {
    id: "auto-repair",
    title: "Auto Repair & Diagnostics",
    category: "Automotive & Transport",
    path: "/auto-repair",
    icon: Wrench,
    accent: "#ef4444",
    badge: "Diagnostic Center",
    tagline: "Turn vehicle breakdowns into immediate diagnostic appointments.",
    description:
      "Modern automotive service platform featuring clean service packages, certified mechanic credentials, and rapid repair quote calculation.",
    features: [
      "Online Diagnostic Booking",
      "Certified Technician Badges",
      "Transparent Repair Estimates",
    ],
  },
  {
    id: "dental-care",
    title: "Dental Care & Private Clinics",
    category: "Healthcare & Medical",
    path: "/dental-care",
    icon: Stethoscope,
    accent: "#06b6d4",
    badge: "Elective & Emergency Care",
    tagline: "Calming, high-trust healthcare portal for private dental practices.",
    description:
      "Eliminates patient anxiety with empathetic typography, verified patient review carousel, procedure breakdowns, and same-day booking.",
    features: [
      "Same-Day Emergency Intake",
      "Interactive Review Carousel",
      "Doctor Credential Matrix",
    ],
  },
  {
    id: "personal-injury",
    title: "Commercial Law & Legal Counsel",
    category: "Legal & Corporate",
    path: "/personal-injury",
    icon: Scale,
    accent: "#d97706",
    badge: "Corporate Litigation",
    tagline: "Authoritative digital presence for commercial legal practice.",
    description:
      "Communicates specialized dispute litigation, partner credentials, and client confidentiality with direct retainer inquiry workflows.",
    features: [
      "Direct Attorney Consultation Form",
      "Practice Area Authority Matrix",
      "Discreet Client WhatsApp Retainer",
    ],
  },
  {
    id: "painting",
    title: "Painting & Decorative Finishing",
    category: "Contractors & Services",
    path: "/painting",
    icon: Paintbrush,
    accent: "#8b5cf6",
    badge: "Architectural Finishes",
    tagline: "Visual showcase for interior decor and commercial painting.",
    description:
      "Presents residential color visualizers, stucco surface restoration, and corporate painting bids with rich before-and-after galleries.",
    features: [
      "Architectural Surface Gallery",
      "Commercial & Residential Specs",
      "Instant WhatsApp Consultation",
    ],
  },
  {
    id: "cleaning",
    title: "Commercial Cleaning & Facilities",
    category: "Contractors & Services",
    path: "/cleaning",
    icon: Sparkles,
    accent: "#10b981",
    badge: "Corporate Janitorial",
    tagline: "High-ticket janitorial and facility maintenance platform.",
    description:
      "Designed to close recurring corporate cleaning contracts, post-construction sanitization, and compliance-driven office maintenance.",
    features: [
      "Recurring Office Contract Sizing",
      "Health & Safety Compliance Proof",
      "Express Booking Dispatch",
    ],
  },
  {
    id: "electrical",
    title: "Electrical & Solar Engineering",
    category: "Contractors & Services",
    path: "/electrical",
    icon: SunMedium,
    accent: "#eab308",
    badge: "Clean Energy & Power",
    tagline: "Power generation and industrial electrical engineering.",
    description:
      "Structured for solar inverter installers, backup energy packages, and industrial wiring contractors needing high-trust client proof.",
    features: [
      "Solar Package Sizing Calculator",
      "Industrial Wiring Specs",
      "Rapid WhatsApp Power Audit",
    ],
  },
  {
    id: "pest-control",
    title: "Pest Control & Fumigation",
    category: "Contractors & Services",
    path: "/pest-control",
    icon: ShieldAlert,
    accent: "#84cc16",
    badge: "Industrial Compliance",
    tagline: "Certified fumigation and commercial extermination services.",
    description:
      "Structured to secure recurring residential treatments and corporate warehouse compliance with safety-certified protocols.",
    features: [
      "Safe Chemical Certifications",
      "Quarterly Maintenance Plans",
      "Direct Emergency Extermination Call",
    ],
  },
  {
    id: "towing-company",
    title: "Towing & Roadside Assistance",
    category: "Automotive & Transport",
    path: "/towing-company",
    icon: Truck,
    accent: "#f97316",
    badge: "Immediate Rescue",
    tagline: "Urgent mobile dispatch for flatbed towing and highway rescue.",
    description:
      "Engineered for high-stress mobile users stranded on highways, featuring 1-click GPS location sharing and instant flatbed dispatch.",
    features: [
      "1-Click GPS Location Call",
      "Flatbed & Heavy Duty Rates",
      "24/7 Live Emergency Operators",
    ],
  },
  {
    id: "tree-removal",
    title: "Tree Removal & Arborist Care",
    category: "Contractors & Services",
    path: "/tree-removal",
    icon: Trees,
    accent: "#15803d",
    badge: "Emergency Storm Care",
    tagline: "High-risk arboricultural services and land development clearing.",
    description:
      "Builds client confidence for dangerous tree falling, crane limb extraction, and storm damage clearing with liability insurance guarantees.",
    features: [
      "Hazard Assessment Request",
      "Emergency Storm Cleanup Hotline",
      "Full Liability Insurance Badges",
    ],
  },
  {
    id: "flooring",
    title: "Flooring & Architectural Surfaces",
    category: "Contractors & Services",
    path: "/flooring",
    icon: Layers,
    accent: "#a855f7",
    badge: "Luxury Interiors",
    tagline: "Surface solutions for luxury residential and commercial floors.",
    description:
      "Showcases luxury hardwood, polished concrete, industrial epoxy, and Italian marble installations with square-meter estimators.",
    features: [
      "Square-Meter Material Estimator",
      "High-Traffic Durability Ratings",
      "Sample Request via WhatsApp",
    ],
  },
  {
    id: "landscaping",
    title: "Landscaping & Estate Grounds",
    category: "Contractors & Services",
    path: "/landscaping",
    icon: Compass,
    accent: "#059669",
    badge: "Outdoor Architecture",
    tagline: "Transform outdoor spaces for estates, hotels, and residences.",
    description:
      "Presents hardscaping, automated irrigation systems, interlocking pavers, and ongoing grounds maintenance for elite properties.",
    features: [
      "3D Garden Render Showcases",
      "Commercial Grounds Contracts",
      "Direct WhatsApp Consultation",
    ],
  },
  {
    id: "locksmith",
    title: "Security & Locksmith Solutions",
    category: "Contractors & Services",
    path: "/locksmith",
    icon: KeyRound,
    accent: "#6366f1",
    badge: "Rapid Lockout",
    tagline: "Rapid residential lockout and commercial access control systems.",
    description:
      "High-conversion mobile layout for emergency lockouts, biometric door installation, and master key security integration.",
    features: [
      "15-Minute Emergency Dispatch",
      "Smart Biometric Lock Audits",
      "Verified Technician Credentials",
    ],
  },
  {
    id: "pressure-demo",
    title: "Pressure Washing & Exterior Care",
    category: "Contractors & Services",
    path: "/pressure-demo",
    icon: Droplets,
    accent: "#3b82f6",
    badge: "Surface Restoration",
    tagline: "Visual before-and-after proof for exterior building restoration.",
    description:
      "Presents deep cleaning of interlocking driveways, commercial warehouse exterior walls, and roof stain removal with high visual proof.",
    features: [
      "Interactive Before/After Sliders",
      "Commercial Facade Proposals",
      "Instant WhatsApp Photo Quote",
    ],
  },
  {
    id: "fashion",
    title: "Luxury Fashion & Kaftan Atelier",
    category: "E-Commerce & Retail",
    path: "/fashion",
    icon: Shirt,
    accent: "#ec4899",
    badge: "Bespoke Couture",
    tagline: "Artisanal luxury fashion, bespoke kaftans, and couture tailoring.",
    description:
      "Designed for VIP clients seeking bespoke tailoring, custom fabric selections, direct measurement submission, and global delivery.",
    features: [
      "Interactive Measurement Intake",
      "VIP Fabric Lookbook",
      "Worldwide Shipping Integration",
    ],
  },
  {
    id: "perfumes",
    title: "Haute Parfumerie & Luxury Scents",
    category: "E-Commerce & Retail",
    path: "/perfumes",
    icon: Flame,
    accent: "#f43f5e",
    badge: "Niche Fragrances",
    tagline: "Sensory branding for luxury perfume houses and oil artisans.",
    description:
      "Features fragrance note olfactory pyramids, discovery sample kits, and luxury bottle presentations crafted to drive high-order cart values.",
    features: [
      "Fragrance Note Breakdown",
      "Discovery Sample Kit Funnel",
      "Express WhatsApp Checkout",
    ],
  },
  {
    id: "tech-gadgets",
    title: "Tech Gadgets & Electronics Hub",
    category: "E-Commerce & Retail",
    path: "/tech-gadgets",
    icon: Smartphone,
    accent: "#0284c7",
    badge: "Omnichannel Retail",
    tagline: "Full-scale consumer electronics storefront with order tracking.",
    description:
      "Engineered for smartphone, laptop, and accessory retailers with verified IMEI lookup, manufacturer warranty badges, and rapid checkout.",
    features: [
      "Live Order & IMEI Tracking",
      "Official Warranty Badges",
      "Direct Paystack / WhatsApp Flow",
    ],
  },
];

export default function Templates() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTemplates = useMemo(() => {
    return TEMPLATES.filter((tpl) => {
      const matchesCategory =
        selectedCategory === "All" || tpl.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        tpl.title.toLowerCase().includes(q) ||
        tpl.category.toLowerCase().includes(q) ||
        tpl.description.toLowerCase().includes(q) ||
        tpl.tagline.toLowerCase().includes(q) ||
        tpl.badge.toLowerCase().includes(q) ||
        tpl.features.some((f) => f.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <PageTransition>
      <SEO
        title="Interactive Website Templates & Industry Prototypes | Veltrix Hub"
        description="Explore 18+ high-conversion website templates and interactive prototypes engineered for Nigerian contractors, auto diagnostics, dental practices, commercial law, and luxury brands."
        keywords="website templates Nigeria, high conversion website templates, contractor website template, dental clinic website, law firm web design Lagos"
      />

      <div className="bg-slate-950 text-white min-h-screen pt-24 pb-20">
        {/* HERO SECTION */}
        <div className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 py-16 sm:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/25 via-transparent to-transparent pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/25 mb-6">
              <Sparkles size={14} className="text-blue-400" />
              <span>Interactive Industry Prototypes</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-tight sm:leading-none mb-6">
              Turnkey Websites Engineered for Real Business Growth
            </h1>

            <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10">
              We do not build generic landing pages. Explore our live, production-ready prototypes tailored specifically for Nigerian client psychology, instant WhatsApp bookings, and mobile-first conversions.
            </p>

            {/* TRUST CHIPS */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-slate-300">
              <span className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3.5 py-2 rounded-lg">
                <CheckCircle2 size={16} className="text-emerald-400" />
                18 Tested Industry Niches
              </span>
              <span className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3.5 py-2 rounded-lg">
                <CheckCircle2 size={16} className="text-emerald-400" />
                100% Mobile & WhatsApp Ready
              </span>
              <span className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3.5 py-2 rounded-lg">
                <CheckCircle2 size={16} className="text-emerald-400" />
                7-Day Rapid Customization
              </span>
            </div>
          </div>
        </div>

        {/* SEARCH AND FILTER BAR */}
        <div className="sticky top-[64px] z-30 bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/80 py-4 shadow-xl">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
              {CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat;
                const count =
                  cat === "All"
                    ? TEMPLATES.length
                    : TEMPLATES.filter((t) => t.category === cat).length;

                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 shrink-0 flex items-center gap-2 ${
                      isActive
                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-bold"
                        : "bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <div className="relative w-full md:w-72 shrink-0">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search templates or industries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-full pl-9 pr-4 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white font-medium"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* TEMPLATES GRID */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          <div className="flex items-center justify-between mb-8">
            <div className="text-xs sm:text-sm text-slate-400">
              Showing{" "}
              <span className="font-bold text-white">{filteredTemplates.length}</span>{" "}
              interactive {filteredTemplates.length === 1 ? "template" : "templates"}
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
              {searchQuery && ` matching "${searchQuery}"`}
            </div>

            {(selectedCategory !== "All" || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 underline"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredTemplates.length === 0 ? (
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-12 text-center max-w-lg mx-auto">
              <Filter size={32} className="mx-auto text-slate-500 mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">No templates found</h3>
              <p className="text-sm text-slate-400 mb-6">
                We did not find any prototypes matching your search. Try searching for "plumbing", "contractor", "law", or clear your filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                View All 18 Templates
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredTemplates.map((template) => {
                const Icon = template.icon;
                const whatsappUrl = `https://wa.me/2348087098270?text=${encodeURIComponent(
                  `Hello Veltrix Hub, I am interested in deploying the ${template.title} website for my business.`
                )}`;

                return (
                  <motion.div
                    key={template.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col bg-slate-900/90 rounded-2xl border border-slate-800 hover:border-slate-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
                  >
                    {/* BROWSER CHROME MOCKUP HEADER */}
                    <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800/80 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                      </div>
                      <div className="text-[11px] font-mono text-slate-500 bg-slate-900/80 px-3 py-0.5 rounded-full border border-slate-800 truncate max-w-[200px]">
                        veltrixhub.ng{template.path}
                      </div>
                      <div className="w-6" />
                    </div>

                    {/* HERO PREVIEW BANNER */}
                    <div
                      className="p-6 relative overflow-hidden flex flex-col justify-between min-h-[160px]"
                      style={{
                        background: `linear-gradient(135deg, #090e1f 0%, #0d1633 100%)`,
                      }}
                    >
                      <div
                        className="absolute -top-12 -right-12 w-36 h-36 rounded-full blur-3xl opacity-25 pointer-events-none"
                        style={{ backgroundColor: template.accent }}
                      />

                      <div className="flex items-start justify-between gap-3 relative z-10">
                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border shadow-md transition-transform group-hover:scale-105"
                          style={{
                            backgroundColor: `${template.accent}15`,
                            borderColor: `${template.accent}40`,
                            color: template.accent,
                          }}
                        >
                          <Icon size={24} />
                        </div>
                        <span
                          className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border"
                          style={{
                            backgroundColor: `${template.accent}15`,
                            borderColor: `${template.accent}30`,
                            color: template.accent,
                          }}
                        >
                          {template.badge}
                        </span>
                      </div>

                      <div className="mt-4 relative z-10">
                        <h2 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                          {template.title}
                        </h2>
                        <p className="text-xs font-medium text-slate-400 mt-1 line-clamp-1">
                          {template.tagline}
                        </p>
                      </div>
                    </div>

                    {/* CONTENT BODY */}
                    <div className="p-6 flex-1 flex flex-col justify-between bg-slate-900/60">
                      <div>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                          {template.description}
                        </p>

                        {/* KEY CONVERSION FEATURES */}
                        <div className="space-y-2 mb-6">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                            Engineered Conversion Hooks:
                          </span>
                          {template.features.map((feature, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-2 text-xs text-slate-300"
                            >
                              <Check
                                size={14}
                                className="text-emerald-400 shrink-0 mt-0.5"
                              />
                              <span>{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* ACTIONS */}
                      <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center gap-2.5">
                        <Link
                          to={template.path}
                          className="w-full sm:flex-1 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/20 active:scale-95"
                        >
                          <span>Launch Demo</span>
                          <ExternalLink size={13} />
                        </Link>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto py-2.5 px-3.5 rounded-lg bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                          title="Deploy this design on WhatsApp"
                        >
                          <FaWhatsapp size={14} />
                          <span className="sm:hidden">Deploy</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* BOTTOM BESPOKE CTA BANNER */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="bg-gradient-to-r from-blue-950/60 via-slate-900 to-slate-950 border border-blue-900/40 rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-3xl relative z-10">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-4">
                Bespoke Architecture
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                Need a Custom Layout or Have Unique Industry Requirements?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                Every prototype shown above is fully adaptable to your business branding, specific service packages, CAC credentials, and corporate identity. We configure, customize, and deploy your live platform within 7 business days.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact"
                  className="py-3.5 px-6 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
                >
                  <span>Book Free Strategy Consultation</span>
                  <ArrowRight size={14} />
                </Link>

                <a
                  href="https://wa.me/2348087098270?text=Hello%20Veltrix%20Hub%2C%20I%20would%20like%20to%20discuss%20a%20website%20project%20for%20my%20business."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-6 rounded-lg bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/30 font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <FaWhatsapp size={16} />
                  <span>Chat With Our Team</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
