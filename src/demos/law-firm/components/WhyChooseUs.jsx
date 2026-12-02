import { FIRM_CONFIG } from "../config/firmConfig";
import { CheckCircle2, UserCheck, MessageSquare, Target } from "lucide-react";

export default function WhyChooseUs() {
  const icons = [CheckCircle2, UserCheck, MessageSquare, Target];

  return (
    <section className="py-16 bg-[#FFFFFF] border-b border-[#D9D6CE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
            Our Distinction
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F33] mt-3 tracking-tight">
            Why Clients Choose Our Firm
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#52606D] mt-3 leading-relaxed">
            We deliver strategic legal representation grounded in thorough statutory analysis, direct partner oversight, and uncompromised client dedication.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FIRM_CONFIG.whyChooseUs.map((pillar, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={pillar.title}
                className="bg-[#F8F7F3] border border-[#D9D6CE] rounded-[3px] p-7 transition-all duration-300 hover:border-[#B08D57] hover:shadow-[0_6px_20px_rgba(11,31,51,0.06)] flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-[3px] bg-[#0B1F33] text-[#B08D57] flex items-center justify-center mb-5 transition-colors group-hover:bg-[#B08D57] group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0B1F33] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-sm text-[#52606D] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
