import { Link } from "react-router-dom";
import { useFirmConfig } from "../config/firmConfig";
import { Phone, Calendar } from "lucide-react";

export default function ConsultationCTA() {
  const firm = useFirmConfig();
  return (
    <section
      className="py-16 text-center bg-[#0B1F33] text-white relative overflow-hidden border-t border-b border-[#1F2933]"
      style={{ backgroundImage: "radial-gradient(ellipse at 50% 0%, rgba(176, 141, 87, 0.12), transparent 60%)" }}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 relative z-10">
        <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57] mb-3">
          Confidential Legal Advisory
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-2xl mx-auto text-white">
          Have a Legal Matter You Need to Discuss?
        </h2>
        <p className="text-[#F8F7F3]/80 font-sans text-base sm:text-lg mt-4 max-w-xl mx-auto leading-relaxed">
          Speak with our legal team about your situation and understand your available options.
        </p>

        <div className="flex justify-center gap-4 mt-8 flex-wrap">
          <Link
            to="/law-firm/contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-sans font-semibold text-[14px] tracking-[0.02em] rounded-[3px] bg-[#F8F7F3] !text-[#0B1F33] hover:bg-[#B08D57] hover:!text-white hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.30)] transition-all duration-200"
          >
            <Calendar size={18} />
            Schedule a Confidential Consultation
          </Link>
          <a
            href={`tel:${firm.phoneRaw}`}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-sans font-semibold text-[14px] tracking-[0.02em] rounded-[3px] bg-transparent border !text-white border-[#D9D6CE]/30 hover:border-[#B08D57] hover:text-[#B08D57] transition-all duration-200"
          >
            <Phone size={18} />
            Call Our Office
          </a>
        </div>

        <p className="text-xs text-[#F8F7F3]/50 font-mono mt-6">
          Direct Telephone: {firm.phone} &bull; Lagos Chambers
        </p>
      </div>
    </section>
  );
}
