import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink, ChevronDown } from "lucide-react";
import PageTransition from "../components/PageTransition";
import SEO from "../components/SEO";
import lawfirm from "../assets/lawfirm.jpg";
import translator from "../assets/translator.png";
import walexfarms from "../assets/walexfarms.webp";
import numace from "../assets/numace.webp";
import affordable from "../assets/affordable.webp";
import nimble from "../assets/nimble.jpg";
import portfolio from "../assets/portfolio.jpg";
import teepearl from "../assets/teepearl.JPG";
import jia from "../assets/jia.jpg";

const projects = [
  {
    title: "Numace Coding Academy",
    industry: "Specialized Technical & Healthcare Training",
    category: "Training",
    challenge:
      "An institute required a structured platform to present professional coding courses and enroll candidates.",
    solution:
      "Developed an educational web platform with course outlines, schedules, and registration workflows.",
    outcome:
      "Streamlined student course inquiries and online program enrollments.",
    image: numace,
    link: "https://www.numaceinstitute.org/",
  },
  {
    title: "Sterling Chambers",
    industry: "Legal Services & Commercial Litigation",
    category: "Website",
    challenge:
      "The firm needed an authoritative digital presence to communicate specialized litigation expertise and attract commercial clients.",
    solution:
      "We engineered a prestigious corporate legal platform with practice area overviews, attorney highlights, and direct consultation scheduling.",
    outcome:
      "Enhanced corporate credibility and streamlined qualified client inquiries for high-stakes dispute resolution.",
    image: lawfirm,
    link: "https://law-firm-blush.vercel.app/",
  },
  {
    title: "Walex Farms & Agro-Services",
    industry: "Commercial Agriculture",
    category: "Website",
    challenge:
      "The business needed a professional online presence to clearly communicate its commercial farming services.",
    solution:
      "We created a modern website that presents the business professionally and makes it easy to understand operations.",
    outcome:
      "Established online credibility and clear channels for corporate agricultural buyer enquiries.",
    image: walexfarms,
    link: "https://agrowalexfarms.vercel.app/",
  },
  {
    title: "NimbleByte Global",
    industry: "Enterprise Technology Solutions",
    category: "Website",
    challenge:
      "Corporate clients questioned service offerings due to an outdated web presence.",
    solution:
      "We created a modern corporate website that presents technical services with authority.",
    outcome:
      "Established immediate enterprise credibility and streamlined B2B proposal discussions.",
    image: nimble,
    link: "https://nimble-byte.com/",
  },
  {
    title: "Affordable Gadgets Hub",
    industry: "Consumer Electronics Retail",
    category: "E-Commerce",
    challenge:
      "The brand needed an online showcase to display available gadgets with price transparency.",
    solution:
      "Designed an e-commerce catalog enabling buyers to inspect product specifications and order.",
    outcome:
      "Boosted customer confidence and reduced routine price inquiry messages.",
    image: affordable,
    link: "https://affordablegadgetshub.vercel.app/",
  },
  {
    title: "Teepearl Event Services",
    industry: "Luxury Event Services & Hospitality",
    category: "Website",
    challenge:
      "The brand required a prestigious digital platform to coordinate client bookings, showcase luxury event portfolios, and communicate full-suite services across Akure and Ekiti.",
    solution:
      "We engineered an elegant, mobile-optimized website featuring interactive service showcases, package details, and direct consultation channels.",
    outcome:
      "Elevated high-end brand perception, streamlined event bookings, and established clear service transparency for corporate and private clients.",
    image: teepearl,
    link: "https://www.teepearleventservices.com/",
  },
  {
    title: "HagiosTech Engineering",
    industry: "Software Engineering & Portfolio",
    category: "Website",
    challenge:
      "A technical developer required a specialized digital portfolio to demonstrate custom software capabilities, live client systems, and technical proficiencies.",
    solution:
      "Engineered a high-performance web platform featuring live project demonstrations, service breakdowns, and direct technical consultation workflows.",
    outcome:
      "Established authoritative engineering credibility and streamlined direct enterprise inquiries for bespoke web applications.",
    image: portfolio,
    link: "https://hagiostech.vercel.app/",
  },
  {
    title: "Language Translator System",
    industry: "Digital Tools & Productivity",
    category: "Website",
    challenge:
      "Users needed a fast, clean interface for converting text across multiple languages in real-time.",
    solution:
      "Engineered a lightweight web tool leveraging translation APIs with an intuitive UI.",
    outcome:
      "Provided an easy-to-use utility for multilingual users and students.",
    image: translator,
    link: "https://language-translators-zeta.vercel.app/",
  },
  {
    title: "Jesus in Africa",
    industry: "Church & Ministry Outreach",
    category: "Website",
    challenge:
      "The ministry needed an inspiring digital presence to coordinate evangelistic crusades across Africa, publish testimonies, receive prayer requests, and engage global partners.",
    solution:
      "Developed an uplifting, responsive web platform featuring upcoming crusade schedules, multimedia highlights, an interactive prayer portal, and online partnership channels.",
    outcome:
      "Expanded continental outreach, deepened partner engagement, and streamlined community prayer submissions and crusade inquiries.",
    image: jia,
    link: "https://jesusinafrica.org/",
  },
];

function ProjectCard({ project, index }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.3, delay: index * 0.03 }}
      className="bg-white rounded-[2px] border border-gray-200 overflow-hidden flex flex-col justify-between"
    >
      <div>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block aspect-[16/9] relative overflow-hidden bg-slate-950 border-b border-gray-100 group flex items-center justify-center"
        >
          <img
            src={project.image}
            alt={`${project.title} project preview`}
            className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-brand-navy/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="inline-flex items-center gap-2 bg-white text-brand-navy text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-[2px]">
              View Project <ExternalLink size={14} />
            </span>
          </div>
        </a>

        <div className="p-6">
          {/* META ROW: Category & Industry */}
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider mb-2">
            <span className="text-brand-muted whitespace-nowrap shrink-0">
              {project.category}
            </span>
            <span className="text-brand-blue whitespace-nowrap text-right shrink-0">
              {project.industry}
            </span>
          </div>

          {/* TITLE */}
          <h3
            className="font-extrabold text-brand-navy text-xl mb-4 truncate"
            title={project.title}
          >
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-blue transition-colors"
            >
              {project.title}
            </a>
          </h3>

          {/* DROPDOWN TOGGLE BUTTON */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="w-full mb-2 px-3.5 py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-[2px] text-xs font-bold text-brand-navy flex items-center justify-between transition-colors group cursor-pointer"
            aria-expanded={isOpen}
          >
            <span className="text-brand-navy group-hover:text-brand-blue transition-colors">
              {isOpen ? "Hide Project Details" : "View Project Details"}
            </span>
            <ChevronDown
              size={15}
              className={`text-brand-blue transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* EXPANDABLE DETAILS DROPDOWN */}
          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className="space-y-2.5 text-xs text-brand-text mt-3 bg-gray-50 p-4 border border-gray-200 rounded-[2px]">
                  <div>
                    <span className="font-bold text-brand-navy block">
                      Challenge:
                    </span>
                    <p>{project.challenge}</p>
                  </div>
                  <div>
                    <span className="font-bold text-brand-navy block">
                      Solution:
                    </span>
                    <p>{project.solution}</p>
                  </div>
                  <div>
                    <span className="font-bold text-brand-blue block">
                      Outcome:
                    </span>
                    <p className="font-semibold text-brand-navy">
                      {project.outcome}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* FOOTER */}
      <div className="p-6 pt-3 border-t border-gray-100 mt-auto flex items-center justify-between">
        <span className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider">
          Client Project
        </span>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-bold uppercase text-brand-navy hover:text-brand-blue inline-flex items-center gap-1 shrink-0 ml-2"
        >
          View Project <ArrowRight size={14} />
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <PageTransition>
      <SEO
        title="Our Portfolio & Featured Work | Veltrix Hub"
        description="Explore custom websites, e-commerce stores, and software applications engineered by Veltrix Hub for corporate and growth-focused businesses."
        keywords="web design portfolio, client case studies, Nigerian software projects, web developer work"
      />
      {/* Hero */}
      <section className="pt-32 pb-10 bg-brand-navy text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight leading-tight">
              Work That Solves<br className="hidden sm:inline" /> Real Business Problems
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Explore digital solutions we have built to help businesses build credibility, establish market trust, and generate real opportunities.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="py-12 bg-brand-gray border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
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
              Ready to Solve Your Online Growth Challenge?
            </h2>
            <p className="text-brand-text text-base sm:text-lg mb-8">
              Let's build a professional digital solution tailored to your business goals.
            </p>
            <a
              href="https://wa.me/2348087098270?text=Hello%20Veltrix%20Hub%2C%20I'd%20like%20to%20discuss%20getting%20my%20business%20online."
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
