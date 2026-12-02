import { Link } from "react-router-dom";
import { useFirmConfig } from "../config/firmConfig";
import { ArrowRight, Building2, Gavel, Home, HeartHandshake, Briefcase, ShieldAlert } from "lucide-react";

export default function PracticeAreasSection() {
  const firm = useFirmConfig();
  const icons = [Building2, Gavel, Home, HeartHandshake, Briefcase, ShieldAlert];

  return (
    <section className="py-16 bg-[#F8F7F3] border-t border-b border-[#D9D6CE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-center md:text-left">
          <div>
            <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
              Legal Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B1F33] tracking-tight mt-3">
              Our Practice Areas
            </h2>
            <p className="max-w-xl mx-auto md:mx-0 text-base sm:text-lg text-[#52606D] mt-3 font-sans leading-relaxed">
              Comprehensive legal counsel tailored to the needs of individuals, families and businesses.
            </p>
          </div>
          <Link
            to="/law-firm/practice-areas"
            className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-sm rounded-[3px] border border-[#D9D6CE] text-[#0B1F33] hover:border-[#0B1F33] transition-all duration-200 self-center md:self-auto"
          >
            All Practice Areas
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Cards Grid (6 practice areas) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {firm.practiceAreas.map((area, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={area.id}
                className="bg-white border border-[#D9D6CE] rounded-[3px] p-8 flex flex-col justify-between group hover:border-[#B08D57] hover:shadow-[0_6px_24px_rgba(11,31,51,0.06)] transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-[3px] bg-[#0B1F33] text-[#B08D57] flex items-center justify-center transition-colors group-hover:bg-[#B08D57] group-hover:text-white">
                      <Icon size={22} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#B08D57]">
                      {area.code}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-[#0B1F33] group-hover:text-[#B08D57] transition-colors mb-3">
                    {area.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#52606D] font-sans mb-6">
                    {area.shortDesc}
                  </p>
                </div>

                <div>
                  <Link
                    to="/law-firm/practice-areas"
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#0B1F33] group-hover:text-[#B08D57] transition-colors"
                  >
                    Learn More <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
