import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useFirmConfig } from "../config/firmConfig";
import { Phone, Calendar, ShieldCheck, CheckCircle2 } from "lucide-react";
import slide8 from "../asset/slide8.jpg";
import slide7 from "../asset/slide7.jpg";
import slide6 from "../asset/slide6.jpg";
import slide5 from "../asset/slide5.jpg";

const SLIDES = [
  {
    id: 1,
    image: slide8,
    eyebrow: "PREMIER LEGAL COUNSEL & ADVOCACY",
    title: "Trusted Legal Representation\nWhen It Matters Most",
    subtitle: "Experienced legal counsel helping individuals and businesses navigate complex legal matters with confidence.",
    badge: "Confidential Advisory",
  },
  {
    id: 2,
    image: slide7,
    eyebrow: "CORPORATE & COMMERCIAL PRACTICE",
    title: "Strategic Advisory for\nComplex Commercial Transactions",
    subtitle: "Guiding businesses, investors, and ventures through high-stakes agreements, corporate filings, and regulatory compliance.",
    badge: "Business Counsel",
  },
  {
    id: 3,
    image: slide6,
    eyebrow: "LITIGATION & DISPUTE RESOLUTION",
    title: "Relentless Defense of\nYour Vital Commercial Rights",
    subtitle: "Experienced courtroom litigators and certified arbitrators safeguarding your legal position before state and federal courts.",
    badge: "Dispute Specialists",
  },
  {
    id: 4,
    image: slide5,
    eyebrow: "PROPERTY & REAL ESTATE LAW",
    title: "Securing High-Value Property\n& Estate Investments",
    subtitle: "Thorough title searches, Governor's consent perfection, and estate planning tailored for individuals and corporate developers.",
    badge: "Property Lawyers",
  }
];

const SLIDE_DURATION = 6000;

export default function HeroSlider() {
  const firm = useFirmConfig();
  const [current, setCurrent] = useState(0);
  const progressAnimRef = useRef(null);

  useEffect(() => {
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);

      if (pct < 100) {
        progressAnimRef.current = requestAnimationFrame(updateProgress);
      } else {
        setCurrent((prev) => (prev + 1) % SLIDES.length);
      }
    };

    progressAnimRef.current = requestAnimationFrame(updateProgress);

    return () => {
      if (progressAnimRef.current) {
        cancelAnimationFrame(progressAnimRef.current);
      }
    };
  }, [current]);

  return (
    <section
      className="relative min-h-[85vh] lg:min-h-[88vh] flex flex-col justify-center overflow-hidden text-white pt-8 pb-12"
      style={{ background: "#0B1F33" }}
    >
      {/* Background Image Layers */}
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? "opacity-100 z-0" : "opacity-0 -z-10"
          }`}
        >
          <div
            className={`absolute inset-0 bg-cover bg-center transition-transform duration-[8000ms] ease-out ${
              index === current ? "scale-105" : "scale-100"
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          {/* Deep Navy gradient overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #0B1F33 0%, rgba(11,31,51,0.92) 55%, rgba(31,41,51,0.70) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, #0B1F33 0%, transparent 40%, rgba(11,31,51,0.50) 100%)",
            }}
          />
        </div>
      ))}

      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #B08D57 1px, transparent 1px), linear-gradient(to bottom, #B08D57 1px, transparent 1px)",
          backgroundSize: "4rem 4rem",
        }}
      />

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 relative z-10 w-full my-auto">
        <div className="max-w-3xl text-center md:text-left mx-auto md:mx-0">

          {/* Eyebrow + Badge */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-5">
            <span className="eyebrow text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-[#B08D57]">
              {SLIDES[current].eyebrow}
            </span>
            <span
              className="px-3 py-1 text-xs font-mono rounded-full backdrop-blur-sm"
              style={{
                background: "rgba(176,141,87,0.15)",
                color: "#B08D57",
                border: "1px solid rgba(176,141,87,0.30)",
              }}
            >
              {SLIDES[current].badge}
            </span>
          </div>

          {/* Headline */}
          <h1 className="!text-white text-3xl sm:text-5xl md:text-6xl font-serif font-bold leading-[1.12] mb-6 tracking-tight whitespace-pre-line">
            {SLIDES[current].title}
          </h1>

          {/* Supporting Copy */}
          <p
            className="text-base sm:text-lg md:text-xl leading-relaxed mb-8 max-w-2xl font-sans"
            style={{ color: "rgba(248,247,243,0.85)" }}
          >
            {SLIDES[current].subtitle}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-6">
            <Link
              to="/law-firm/contact"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 font-sans font-semibold text-[14px] tracking-[0.02em] rounded-[3px] bg-[#F8F7F3] !text-[#0B1F33] hover:bg-[#B08D57] hover:!text-white hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.30)] transition-all duration-200"
            >
              <Calendar size={18} />
              Schedule a Consultation
            </Link>

            <a
              href={`tel:${firm.phoneRaw}`}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#D9D6CE]/30 hover:border-[#B08D57] text-[#F8F7F3]/90 hover:text-[#B08D57] font-semibold text-[14px] rounded-[3px] transition-all duration-200"
            >
              <Phone size={18} />
              Call Our Office
            </a>
          </div>

          {/* Small Trust Statement Below CTAs */}
          <div className="flex items-center justify-center md:justify-start gap-2 text-xs sm:text-sm font-mono text-[#B08D57]/90 pt-2">
            <ShieldCheck size={16} className="text-[#B08D57] shrink-0" />
            <span>Experienced Attorneys &bull; Confidential Consultations &bull; Client-Focused Representation</span>
          </div>

        </div>
      </div>
    </section>
  );
}
