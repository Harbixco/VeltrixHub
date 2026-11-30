import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import PageTransition from "../components/PageTransition";
import SEO from "../components/SEO";

// Real screenshot images for all 18 demo templates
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

const categories = [
  "All",
  "Contractor",
  "Home Services",
  "Automotive",
  "Healthcare",
  "Legal",
  "E-Commerce",
];

const templates = [
  {
    title: "General Contractor",
    industry: "Civil Engineering & Construction",
    category: "Contractor",
    challenge:
      "Construction firms struggle to communicate safety credentials, active project portfolios, and earn corporate bidding trust.",
    solution:
      "Engineered a distinguished commercial construction website featuring project case studies, licensing milestones, and consultation booking.",
    outcome:
      "Positions the firm as a reputable contractor for corporate biddings and private residential builds.",
    image: contractorImg,
    tags: ["Construction", "Commercial Builds", "Quote Dispatch"],
    link: "/contractor",
  },
  {
    title: "Plumbing Services",
    industry: "Emergency & Residential Plumbing",
    category: "Home Services",
    challenge:
      "Homeowners facing plumbing emergencies need instant phone dispatch and transparent pricing without booking friction.",
    solution:
      "Designed a clean, mobile-first plumbing website with 1-touch emergency calling, diagnostic galleries, and transparent service tiers.",
    outcome:
      "Drives direct emergency call-outs and generates steady inquiries for commercial drainage contracts.",
    image: plumbingServicesImg,
    tags: ["Emergency Dispatch", "Pipe Repairs", "Transparent Pricing"],
    link: "/plumbing-services",
  },
  {
    title: "Auto Repair & Servicing",
    industry: "Vehicle Diagnostics & Maintenance",
    category: "Automotive",
    challenge:
      "Vehicle owners hesitate to visit independent mechanic workshops without clear diagnostics, warranty proof, and upfront cost estimates.",
    solution:
      "Created a modern auto workshop website with diagnostic booking, certified mechanic profiles, and routine maintenance packages.",
    outcome:
      "Builds customer trust and increases direct workshop drive-ins for diagnostics and routine maintenance.",
    image: autoRepairImg,
    tags: ["Auto Diagnostics", "Certified Mechanics", "Repair Booking"],
    link: "/auto-repair",
  },
  {
    title: "Dental Care Clinic",
    industry: "Private Dental Practice",
    category: "Healthcare",
    challenge:
      "Private dental practices need to ease patient anxiety and simplify booking for elective procedures and dental emergencies.",
    solution:
      "Developed an inviting healthcare website with verified patient reviews, doctor credentials, and clean appointment booking.",
    outcome:
      "Eliminates patient hesitation and delivers qualified appointment bookings for cleanings and cosmetic care.",
    image: dentalCareImg,
    tags: ["Dental Practice", "Patient Reviews", "Emergency Intake"],
    link: "/dental-care",
  },
  {
    title: "Commercial Law Firm",
    industry: "Corporate Law & Commercial Litigation",
    category: "Legal",
    challenge:
      "The firm required an authoritative digital presence to communicate specialized dispute litigation and secure corporate retainers.",
    solution:
      "Engineered a prestigious corporate legal platform highlighting practice area overviews, partner backgrounds, and consultation forms.",
    outcome:
      "Enhances firm prestige and streamlines corporate client inquiries for commercial dispute representation.",
    image: personalInjuryImg,
    tags: ["Corporate Law", "Litigation", "Client Retainers"],
    link: "/personal-injury",
  },
  {
    title: "Painting & Decorating",
    industry: "Architectural Painting & Finishes",
    category: "Contractor",
    challenge:
      "Painting contractors struggle to demonstrate surface preparation standards, color quality, and professional finishes with words alone.",
    solution:
      "Engineered a visual portfolio platform featuring color palettes, residential living spaces, and commercial exterior specifications.",
    outcome:
      "Provides compelling visual proof of workmanship and increases commercial renovation bid opportunities.",
    image: paintingImg,
    tags: ["Interior Finishing", "Commercial Stucco", "Surface Gallery"],
    link: "/painting",
  },
  {
    title: "Commercial Cleaning",
    industry: "Office Cleaning & Facility Care",
    category: "Home Services",
    challenge:
      "Corporate facility managers require proof of health compliance, recurring contract options, and transparent cleaning scopes.",
    solution:
      "Developed a corporate cleaning platform detailing janitorial schedules, safety certifications, and custom quote forms.",
    outcome:
      "Secures recurring commercial office cleaning agreements and post-construction sanitization contracts.",
    image: cleaningImg,
    tags: ["Office Cleaning", "Janitorial Scope", "Recurring Contracts"],
    link: "/cleaning",
  },
  {
    title: "Electrical & Solar Engineering",
    industry: "Solar Energy & Power Systems",
    category: "Contractor",
    challenge:
      "Energy buyers need reliable guidance on solar inverter sizing, battery storage capacities, and certified installation standards.",
    solution:
      "Built an informative solar engineering website highlighting energy packages, warranty standards, and on-site audit booking.",
    outcome:
      "Converts routine power inquiries into scheduled on-site commercial and residential solar installations.",
    image: electricalImg,
    tags: ["Solar Power", "Inverters", "Energy Audits"],
    link: "/electrical",
  },
  {
    title: "Pest Control & Fumigation",
    industry: "Pest Extermination & Fumigation",
    category: "Home Services",
    challenge:
      "Residential and warehouse clients require certified fumigation schedules, safety-approved chemicals, and fast response times.",
    solution:
      "Created a compliance-focused pest control platform with scheduled service packages and emergency extermination dispatch.",
    outcome:
      "Drives recurring quarterly facility maintenance agreements and immediate residential extermination calls.",
    image: pestControlImg,
    tags: ["Fumigation Plans", "Safe Chemicals", "Warehouse Care"],
    link: "/pest-control",
  },
  {
    title: "Towing & Roadside Assistance",
    industry: "24/7 Roadside Rescue & Recovery",
    category: "Automotive",
    challenge:
      "Stranded drivers searching on mobile require immediate emergency contact, flatbed rates, and location dispatch without delays.",
    solution:
      "Engineered an ultra-fast roadside rescue website featuring 1-click GPS call-out buttons, flatbed rates, and live dispatch lines.",
    outcome:
      "Accelerates emergency towing requests and reduces call-to-dispatch response times.",
    image: towingCompanyImg,
    tags: ["Emergency Towing", "Flatbed Recovery", "GPS Call-Out"],
    link: "/towing-company",
  },
  {
    title: "Tree Removal & Care",
    industry: "Tree Care & Land Clearing",
    category: "Home Services",
    challenge:
      "Property owners need fully insured arborists for hazardous tree extraction, storm debris removal, and crane work.",
    solution:
      "Designed a high-trust tree care website highlighting liability insurance coverage, safety equipment, and emergency clearing.",
    outcome:
      "Instills customer confidence in high-risk tree cutting and generates steady residential service inquiries.",
    image: treeRemovalImg,
    tags: ["Hazard Extraction", "Insured Arborist", "Storm Clearing"],
    link: "/tree-removal",
  },
  {
    title: "Flooring & Architectural Surfaces",
    industry: "Hardwood, Epoxy & Tile Surfaces",
    category: "Contractor",
    challenge:
      "Developers and homeowners need to inspect finish options, durability grades, and square-meter pricing before ordering samples.",
    solution:
      "Built an architectural surface portfolio showcasing hardwood, luxury vinyl tile, industrial epoxy, and marble options.",
    outcome:
      "Attracts high-value residential and commercial flooring installations with pre-qualified client inquiries.",
    image: flooringImg,
    tags: ["Hardwood Flooring", "Industrial Epoxy", "Tile Installation"],
    link: "/flooring",
  },
  {
    title: "Landscaping & Gardens",
    industry: "Landscape Architecture & Grounds",
    category: "Home Services",
    challenge:
      "Estate owners need visual proof of past landscape architecture, interlocking paving, and ongoing grounds maintenance.",
    solution:
      "Created an aesthetic portfolio website featuring 3D renders, garden transformations, and seasonal maintenance plans.",
    outcome:
      "Elevates brand prestige and attracts high-end residential and hotel grounds management contracts.",
    image: landscapingImg,
    tags: ["Garden Design", "Interlocking Pavers", "Grounds Maintenance"],
    link: "/landscaping",
  },
  {
    title: "Locksmith & Security",
    industry: "Emergency Lockout & Smart Access",
    category: "Home Services",
    challenge:
      "Customers locked out of offices or vehicles need rapid technician verification and reliable arrival guarantees.",
    solution:
      "Developed an urgent response layout with live technician credentials, verified service badges, and smart lock upgrades.",
    outcome:
      "Captures high-intent emergency lockout requests and generates corporate access control contracts.",
    image: locksmithImg,
    tags: ["Emergency Lockout", "Smart Access", "Key Replacement"],
    link: "/locksmith",
  },
  {
    title: "Pressure Washing",
    industry: "Exterior Washing & Restorations",
    category: "Home Services",
    challenge:
      "Property owners need immediate visual proof showing before-and-after surface restoration before scheduling cleanings.",
    solution:
      "Created a high-impact before-and-after visual showcase for driveways, roofs, commercial facades, and exterior siding.",
    outcome:
      "Dramatically improves quote conversions by proving clean exterior results upfront.",
    image: pressureDemoImg,
    tags: ["Power Washing", "Interlocking Driveways", "Facade Renewal"],
    link: "/pressure-demo",
  },
  {
    title: "Fashion & Boutique",
    industry: "Bespoke Couture & Fashion Apparel",
    category: "E-Commerce",
    challenge:
      "High-end fashion designers need an elegant digital catalog for bespoke orders, fabric options, and VIP client measurements.",
    solution:
      "Engineered a luxury boutique website with measurement guides, lookbooks, and seamless WhatsApp ordering channels.",
    outcome:
      "Elevates brand perception and facilitates custom tailoring orders for local and international clients.",
    image: fashionImg,
    tags: ["Bespoke Tailoring", "Online Boutique", "WhatsApp Ordering"],
    link: "/fashion",
  },
  {
    title: "Perfumes & Fragrances",
    industry: "Luxury Scents & Fragrances",
    category: "E-Commerce",
    challenge:
      "Niche perfume retailers need to communicate fragrance notes, olfactory pyramids, and discovery sample sets online.",
    solution:
      "Designed a sensory e-commerce experience with fragrance note breakdowns, sample discovery sets, and express checkout.",
    outcome:
      "Increases sample kit sales and converts discovery buyers into repeat full-bottle fragrance orders.",
    image: perfumesImg,
    tags: ["Perfume House", "Fragrance Notes", "Sample Discovery"],
    link: "/perfumes",
  },
  {
    title: "Tech Gadgets & Electronics",
    industry: "Smartphones & Consumer Electronics",
    category: "E-Commerce",
    challenge:
      "Electronics retailers need an organized digital catalog with warranty checks, IMEI verification, and product tracking.",
    solution:
      "Built a full consumer electronics storefront with device comparison specs, stock verification, and instant checkout.",
    outcome:
      "Builds customer buying confidence and reduces routine price and stock availability inquiries.",
    image: gadgetsImg,
    tags: ["Consumer Electronics", "IMEI Tracking", "Online Store"],
    link: "/tech-gadgets",
  },
];

export default function Templates() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? templates : templates.filter((t) => t.category === active);

  return (
    <PageTransition>
      <SEO
        title="Website Templates | Veltrix Hub"
        description="Explore 18 ready-made website templates across key industries in Nigeria. Each design is fully customizable for your brand, services, and content."
        keywords="website templates Nigeria, business websites, contractor website, law firm web design, dental practice website, e-commerce templates"
      />

      {/* Hero */}
      <section className="pt-32 pb-10 bg-brand-navy text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-3">
              WEBSITE TEMPLATES
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
              Ready-to-Deploy Websites<br className="hidden sm:inline" /> for Nigerian Businesses
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Explore our ready-made website templates across 18 key industries. Each design is fully customizable to match your brand, services, and content.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="py-10 bg-brand-gray border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-[2px] text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  active === cat
                    ? "bg-brand-navy text-white"
                    : "bg-white text-brand-navy hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((t, i) => (
                <motion.div
                  key={t.title}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="bg-white rounded-[2px] border border-gray-200 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <Link
                      to={t.link}
                      className="block aspect-[16/9] relative overflow-hidden bg-slate-950 border-b border-gray-100 group flex items-center justify-center"
                    >
                      <img
                        src={t.image}
                        alt={`${t.title} template preview`}
                        className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="inline-flex items-center gap-2 bg-white text-brand-navy text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-[2px]">
                          View Template <ExternalLink size={14} />
                        </span>
                      </div>
                    </Link>

                    <div className="p-6">
                      <div className="flex items-center justify-between text-xs font-bold text-brand-muted uppercase tracking-wider mb-2">
                        <span>{t.category}</span>
                        <span className="text-brand-blue">{t.industry}</span>
                      </div>

                      <h3 className="font-extrabold text-brand-navy text-xl mb-4">
                        <Link
                          to={t.link}
                          className="hover:text-brand-blue transition-colors"
                        >
                          {t.title}
                        </Link>
                      </h3>

                      <div className="space-y-2.5 text-xs text-brand-text mb-6 bg-gray-50 p-4 border border-gray-200 rounded-[2px]">
                        <div>
                          <span className="font-bold text-brand-navy block">Challenge:</span>
                          <p>{t.challenge}</p>
                        </div>
                        <div>
                          <span className="font-bold text-brand-navy block">Solution:</span>
                          <p>{t.solution}</p>
                        </div>
                        <div>
                          <span className="font-bold text-brand-blue block">Outcome:</span>
                          <p className="font-semibold text-brand-navy">{t.outcome}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-gray-100 mt-auto flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {t.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-[2px] text-[10px] font-bold uppercase bg-gray-100 text-brand-navy"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={t.link}
                      className="text-xs font-bold uppercase text-brand-navy hover:text-brand-blue inline-flex items-center gap-1 shrink-0 ml-2"
                    >
                      View <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy mb-4">
              Need a Custom Website for Your Business?
            </h2>
            <p className="text-brand-text text-base sm:text-lg mb-8">
              Every template above can be customized for your company, or we can build a completely bespoke website tailored to your exact requirements.
            </p>
            <a
              href="https://wa.me/2348087098270?text=Hello%20Veltrix%20Hub%2C%20I'd%20like%20to%20discuss%20a%20website%20template%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-navy hover:bg-brand-blue text-white font-semibold px-8 py-4 rounded-[2px] transition-colors duration-200 inline-flex items-center gap-2"
            >
              Get a Free Consultation <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
