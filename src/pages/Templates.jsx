import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ExternalLink, ArrowRight, Filter } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import PageTransition from "../components/PageTransition";
import SEO from "../components/SEO";

// Real screenshot images for each demo template
import autoRepairImg from "../demos/assets/auto-repair.JPG";
import cleaningImg from "../demos/assets/cleaning.JPG";
import contractorImg from "../demos/assets/contractor.JPG";
import dentalCareImg from "../demos/assets/dental-care.JPG";
import electricalImg from "../demos/assets/electrical.JPG";
import fashionImg from "../demos/assets/fashion.JPG";
import flooringImg from "../demos/assets/flooring.JPG";
import gadgetsImg from "../demos/assets/gadgets.JPG";
import landscapingImg from "../demos/assets/Landscaping.JPG";
import locksmithImg from "../demos/assets/Locksmith.JPG";
import paintingImg from "../demos/assets/painting.JPG";
import perfumesImg from "../demos/assets/perfumes.JPG";
import personalInjuryImg from "../demos/assets/personal-injury.JPG";
import pestControlImg from "../demos/assets/pest-control.JPG";
import plumbingServicesImg from "../demos/assets/plumbing-services.JPG";
import pressureDemoImg from "../demos/assets/pressure-demo.JPG";
import towingCompanyImg from "../demos/assets/towing-company.JPG";
import treeRemovalImg from "../demos/assets/tree-removal.JPG";

const CATEGORIES = [
  "All",
  "Contractors & Trades",
  "Automotive",
  "Medical & Dental",
  "Legal & Corporate",
  "Cleaning & Maintenance",
  "Online Stores",
];

const TEMPLATES = [
  {
    id: "contractor",
    title: "General Contractor",
    category: "Contractors & Trades",
    path: "/contractor",
    image: contractorImg,
    description: "Built for building contractors, civil engineers, and construction companies.",
  },
  {
    id: "plumbing",
    title: "Plumbing Services",
    category: "Contractors & Trades",
    path: "/plumbing-services",
    image: plumbingServicesImg,
    description: "Designed for residential plumbing, pipe repairs, and emergency call-outs.",
  },
  {
    id: "auto-repair",
    title: "Auto Repair & Servicing",
    category: "Automotive",
    path: "/auto-repair",
    image: autoRepairImg,
    description: "Complete layout for auto mechanics, diagnostic centers, and car workshops.",
  },
  {
    id: "dental-care",
    title: "Dental Clinic",
    category: "Medical & Dental",
    path: "/dental-care",
    image: dentalCareImg,
    description: "Clean, professional website for dental clinics and private dental practices.",
  },
  {
    id: "personal-injury",
    title: "Commercial Law Firm",
    category: "Legal & Corporate",
    path: "/personal-injury",
    image: personalInjuryImg,
    description: "Authoritative design for commercial lawyers, solicitors, and law firms.",
  },
  {
    id: "painting",
    title: "Painting & Decorating",
    category: "Contractors & Trades",
    path: "/painting",
    image: paintingImg,
    description: "Visual portfolio for residential and commercial painting contractors.",
  },
  {
    id: "cleaning",
    title: "Commercial Cleaning",
    category: "Cleaning & Maintenance",
    path: "/cleaning",
    image: cleaningImg,
    description: "Structured for office cleaning companies, janitors, and facility managers.",
  },
  {
    id: "electrical",
    title: "Electrical & Solar",
    category: "Contractors & Trades",
    path: "/electrical",
    image: electricalImg,
    description: "Designed for solar inverter installers, electricians, and power contractors.",
  },
  {
    id: "pest-control",
    title: "Pest Control & Fumigation",
    category: "Cleaning & Maintenance",
    path: "/pest-control",
    image: pestControlImg,
    description: "Professional website for residential and commercial fumigation services.",
  },
  {
    id: "towing-company",
    title: "Towing & Roadside Assistance",
    category: "Automotive",
    path: "/towing-company",
    image: towingCompanyImg,
    description: "Fast-loading website for 24/7 towing and emergency roadside rescue.",
  },
  {
    id: "tree-removal",
    title: "Tree Removal & Care",
    category: "Contractors & Trades",
    path: "/tree-removal",
    image: treeRemovalImg,
    description: "Built for tree care specialists, arborist work, and land clearing.",
  },
  {
    id: "flooring",
    title: "Flooring & Tiling",
    category: "Contractors & Trades",
    path: "/flooring",
    image: flooringImg,
    description: "Showcase website for hardwood, tile, epoxy, and flooring installers.",
  },
  {
    id: "landscaping",
    title: "Landscaping & Gardens",
    category: "Contractors & Trades",
    path: "/landscaping",
    image: landscapingImg,
    description: "Designed for landscape contractors, gardeners, and grounds maintenance.",
  },
  {
    id: "locksmith",
    title: "Locksmith & Security",
    category: "Contractors & Trades",
    path: "/locksmith",
    image: locksmithImg,
    description: "Emergency layout for locksmiths and security system installers.",
  },
  {
    id: "pressure-demo",
    title: "Pressure Washing",
    category: "Cleaning & Maintenance",
    path: "/pressure-demo",
    image: pressureDemoImg,
    description: "Visual before-and-after layout for exterior washing and power cleaning.",
  },
  {
    id: "fashion",
    title: "Fashion & Boutique",
    category: "Online Stores",
    path: "/fashion",
    image: fashionImg,
    description: "Elegant online store for fashion designers, boutiques, and clothing brands.",
  },
  {
    id: "perfumes",
    title: "Perfumes & Fragrances",
    category: "Online Stores",
    path: "/perfumes",
    image: perfumesImg,
    description: "Luxury storefront for perfume retailers, oil artisans, and scent brands.",
  },
  {
    id: "tech-gadgets",
    title: "Tech Gadgets & Electronics",
    category: "Online Stores",
    path: "/tech-gadgets",
    image: gadgetsImg,
    description: "Feature-rich online store for smartphone, gadget, and electronics retailers.",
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
        tpl.description.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <PageTransition>
      <SEO
        title="Website Templates | Veltrix Hub"
        description="Browse sample website templates built for Nigerian businesses. Choose a design and we customize it to match your brand, services, and content."
        keywords="website templates Nigeria, business website designs, contractor website template, dental clinic website, legal website template"
      />

      <div className="bg-slate-950 text-white min-h-screen pt-20 pb-16">
        {/* HEADER SECTION */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Website Templates
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Choose a design you like for your business. We will customize the colors, text, images, and features to match your exact brand and services.
          </p>
        </div>

        {/* SEARCH AND FILTER BAR */}
        <div className="sticky top-[64px] z-30 bg-slate-950/95 backdrop-blur-md border-y border-slate-800 py-3 shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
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
                    className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors shrink-0 flex items-center gap-1.5 ${
                      isActive
                        ? "bg-blue-600 text-white font-semibold"
                        : "bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.2 rounded ${
                        isActive ? "bg-white/20 text-white" : "text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64 shrink-0">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-8 py-1.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* TEMPLATES GRID */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
          <div className="flex items-center justify-between mb-6 text-xs sm:text-sm text-slate-400">
            <div>
              Showing <span className="font-semibold text-white">{filteredTemplates.length}</span>{" "}
              {filteredTemplates.length === 1 ? "template" : "templates"}
              {selectedCategory !== "All" && ` in ${selectedCategory}`}
              {searchQuery && ` matching "${searchQuery}"`}
            </div>

            {(selectedCategory !== "All" || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="text-blue-400 hover:text-blue-300 font-medium"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredTemplates.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-10 text-center max-w-md mx-auto">
              <Filter size={28} className="mx-auto text-slate-500 mb-3" />
              <h3 className="text-base font-bold text-white mb-1">No templates found</h3>
              <p className="text-xs text-slate-400 mb-4">
                We could not find any templates matching your search.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs transition-colors"
              >
                View all templates
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTemplates.map((template) => {
                const whatsappUrl = `https://wa.me/2348087098270?text=${encodeURIComponent(
                  `Hello Veltrix Hub, I saw the ${template.title} website template and I am interested in building a website like this for my business.`
                )}`;

                return (
                  <motion.div
                    key={template.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col bg-slate-900 rounded-xl border border-slate-800 hover:border-slate-700 overflow-hidden shadow-sm hover:shadow-lg transition-all group"
                  >
                    {/* REAL SCREENSHOT PREVIEW */}
                    <Link
                      to={template.path}
                      className="relative aspect-[16/10] overflow-hidden bg-slate-950 border-b border-slate-800 block cursor-pointer"
                    >
                      <img
                        src={template.image}
                        alt={`${template.title} template preview`}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                    </Link>

                    {/* CONTENT BODY */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-semibold text-blue-400 block mb-1">
                          {template.category}
                        </span>
                        <h2 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mb-2">
                          {template.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {template.description}
                        </p>
                      </div>

                      {/* ACTION BUTTONS */}
                      <div className="pt-4 mt-5 border-t border-slate-800 flex items-center gap-2.5">
                        <Link
                          to={template.path}
                          className="flex-1 py-2.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={13} />
                        </Link>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2.5 px-3 rounded-lg bg-emerald-600/15 hover:bg-emerald-600/25 text-emerald-400 border border-emerald-500/30 font-semibold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors"
                          title="Get this template on WhatsApp"
                        >
                          <FaWhatsapp size={15} />
                          <span>Get Template</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* BOTTOM SECTION */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 text-center max-w-3xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Need a custom website?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 max-w-xl mx-auto">
              If you have specific requirements or want a website built from scratch for your business, we can design and develop it for you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact"
                className="w-full sm:w-auto py-2.5 px-5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>Contact Us</span>
                <ArrowRight size={14} />
              </Link>
              <a
                href="https://wa.me/2348087098270?text=Hello%20Veltrix%20Hub%2C%20I%20would%20like%20to%20discuss%20a%20website%20project%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto py-2.5 px-5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/30 font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
              >
                <FaWhatsapp size={15} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
