import { FIRM_CONFIG } from "../config/firmConfig";
import { ShieldCheck, Award, Lock, Users } from "lucide-react";

export default function TrustBar() {
  const icons = [Award, Users, ShieldCheck, Lock];

  return (
    <section className="bg-[#1F2933] border-b border-[#0B1F33] text-white py-6 relative z-20 shadow-md">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-rgba(217,214,206,0.15)">
          {FIRM_CONFIG.trustStats.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div key={item.label} className={`flex items-center gap-4 ${idx !== 0 ? "sm:pl-6" : ""} ${idx > 1 ? "pt-4 sm:pt-0" : ""}`}>
                <div className="w-12 h-12 rounded-full bg-[#0B1F33] border border-[#B08D57]/30 flex items-center justify-center text-[#B08D57] shrink-0">
                  <Icon size={22} />
                </div>
                <div>
                  <div className="font-mono text-xl sm:text-2xl font-bold text-[#B08D57] leading-none mb-1">
                    {item.value}
                  </div>
                  <div className="font-sans text-xs sm:text-sm font-semibold text-white tracking-wide">
                    {item.label}
                  </div>
                  <div className="font-sans text-[11px] text-[#F8F7F3]/60 hidden lg:block mt-0.5">
                    {item.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
