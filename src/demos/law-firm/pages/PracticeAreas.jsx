import { Link } from "react-router-dom";
import { FIRM_CONFIG } from "../config/firmConfig";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function PracticeAreas() {
  return (
    <>
      {/* Hero */}
      <section
        className="py-14 bg-[#0B1F33] text-white border-b border-[#1F2933]"
        style={{ backgroundImage: "radial-gradient(ellipse at 85% 10%, rgba(176, 141, 87, 0.08), transparent 50%)" }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
          <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
            Comprehensive Legal Services
          </span>
          <h1 className="text-white font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 max-w-[720px] tracking-tight">
            Our Practice Areas
          </h1>
          <p className="text-[#F8F7F3]/80 font-sans text-base sm:text-lg mt-4 max-w-[580px] leading-relaxed">
            Comprehensive legal counsel tailored to the needs of individuals, families and businesses across Nigeria.
          </p>
        </div>
      </section>

      {/* Practice Areas List */}
      <section className="py-16 bg-[#F8F7F3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
          <div className="flex flex-col gap-8">
            {FIRM_CONFIG.practiceAreas.map((area) => (
              <div
                key={area.id}
                className="bg-white border border-[#D9D6CE] rounded-[3px] p-8 lg:p-10 shadow-sm hover:border-[#B08D57] transition-all duration-200"
              >
                <div className="grid grid-cols-1 lg:grid-cols-[80px_1fr_1fr] gap-6 lg:gap-10 items-start">
                  <span className="font-mono text-xl font-bold text-[#B08D57]">
                    {area.code}
                  </span>

                  <div>
                    <h2 className="font-serif text-2xl font-bold text-[#0B1F33] mb-3">
                      {area.title}
                    </h2>
                    <p className="font-sans text-sm sm:text-base text-[#52606D] leading-relaxed mb-4">
                      {area.fullDesc}
                    </p>
                    <Link
                      to="/law-firm/contact"
                      className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase text-[#0B1F33] hover:text-[#B08D57] transition-colors"
                    >
                      Consult On This Practice <ArrowRight size={14} />
                    </Link>
                  </div>

                  <div className="bg-[#F8F7F3] border border-[#D9D6CE]/60 rounded-[3px] p-5">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#B08D57] font-semibold mb-3">
                      Core Specializations
                    </h3>
                    <ul className="space-y-2.5">
                      {area.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#52606D] font-sans">
                          <CheckCircle2 size={16} className="text-[#B08D57] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section
        className="py-16 text-center bg-[#0B1F33] text-white border-t border-[#1F2933]"
        style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(176, 141, 87, 0.08), transparent 55%)" }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
          <h2 className="text-white font-serif text-3xl sm:text-4xl font-bold tracking-tight">
            Not Sure Which Practice Area Fits Your Needs?
          </h2>
          <p className="text-[#F8F7F3]/75 font-sans text-base mt-3.5 max-w-xl mx-auto">
            Contact our office to describe your situation. Our intake desk will direct you to the appropriate legal team.
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <Link
              to="/law-firm/contact"
              className="inline-flex items-center justify-center px-7 py-3 font-sans font-semibold text-[14px] rounded-[3px] bg-[#F8F7F3] !text-[#0B1F33] hover:bg-[#B08D57] hover:!text-white transition-all duration-200"
            >
              Schedule a Consultation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
