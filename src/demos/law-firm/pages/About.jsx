import { Link } from "react-router-dom";
import { FIRM_CONFIG } from "../config/firmConfig";
import { ShieldCheck, Target, Award, Users, Scale } from "lucide-react";
import slide7 from "../asset/slide7.jpg";
import slide1 from "../asset/slide1.jpg";
import slide2 from "../asset/slide2.jpg";
import slide3 from "../asset/slide3.jpg";

const PILLARS = [
  {
    title: "Legal Expertise",
    body: "Comprehensive knowledge of statutory frameworks, court precedents, and corporate regulations in Nigeria.",
    icon: Scale
  },
  {
    title: "Firm Philosophy",
    body: "Preemptive risk identification and decisive advocacy tailored to achieve clear, practical legal outcomes.",
    icon: Target
  },
  {
    title: "Client Focus",
    body: "Transparent communication, accessible partner engagement, and dedicated counsel at every stage.",
    icon: Users
  },
  {
    title: "Uncompromising Integrity",
    body: "Ethical standards, strict confidentiality, and unyielding fidelity to our clients' best interests.",
    icon: ShieldCheck
  }
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section
        className="py-14 bg-[#0B1F33] text-white border-b border-[#1F2933]"
        style={{ backgroundImage: "radial-gradient(ellipse at 85% 10%, rgba(176, 141, 87, 0.08), transparent 50%)" }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
          <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
            About {FIRM_CONFIG.name}
          </span>
          <h1 className="text-white font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 max-w-[760px] tracking-tight">
            A Firm Built on Experience, Integrity and Trust
          </h1>
          <p className="text-[#F8F7F3]/80 font-sans text-base sm:text-lg mt-4 max-w-[620px] leading-relaxed">
            Full-service legal counsel serving individuals, businesses, and institutions with technical precision and resolute advocacy.
          </p>
        </div>
      </section>

      {/* Story & Commitment */}
      <section className="py-16 bg-[#F8F7F3] border-b border-[#D9D6CE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-[0.85fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="relative border border-[#D9D6CE] p-2 rounded-[3px] bg-white shadow-sm" aria-hidden="true">
            <img
              src={slide7}
              className="w-full h-full object-cover rounded-[2px]"
              alt="Law firm meeting room"
            />
          </div>
          <div>
            <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
              Our Foundation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F33] mt-3 tracking-tight">
              Delivering Counsel Where Precision Matters Most
            </h2>
            <p className="font-sans text-[15.5px] leading-[1.75] text-[#52606D] mt-4">
              {FIRM_CONFIG.name} was established to provide clear, actionable legal advice stripped of unnecessary complexity. We assist clients across corporate transactions, litigation, real estate, family law, employment, and criminal defense.
            </p>
            <p className="font-sans text-[15.5px] leading-[1.75] text-[#52606D] mt-3">
              Our lawyers operate at the intersection of business strategy and statutory law, ensuring that every client receives direct partner attention and thorough representation.
            </p>
            <div className="mt-8">
              <Link
                to="/law-firm/contact"
                className="inline-flex items-center justify-center px-7 py-3 font-sans font-semibold text-[14px] rounded-[3px] bg-[#0B1F33] text-white hover:bg-[#B08D57] transition-all duration-200"
              >
                Schedule Consultation With Our Firm
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-16 bg-[#FFFFFF] border-b border-[#D9D6CE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
          <div className="max-w-[560px] mb-12">
            <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
              Core Principles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F33] mt-3 tracking-tight">
              Our Core Pillars
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="bg-[#F8F7F3] border border-[#D9D6CE] rounded-[3px] p-7 transition-all duration-200 hover:border-[#B08D57] hover:shadow-[0_4px_16px_rgba(11,31,51,0.05)]"
                >
                  <div className="w-10 h-10 rounded bg-[#0B1F33] text-[#B08D57] flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#0B1F33] mb-2.5">{p.title}</h3>
                  <p className="font-sans text-sm text-[#52606D] leading-relaxed">{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
