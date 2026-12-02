import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    rating: 5,
    quote:
      "Sterling Chambers guided our corporate group through a complex commercial restructuring with absolute precision. Their team identified regulatory risks well before they affected our operations.",
    name: "Chief Olamide Adeleke",
    role: "Group Managing Director",
    category: "Corporate & Commercial Law",
  },
  {
    quote:
      "When our real estate acquisition ran into title disputes, Sterling Chambers stepped in with thorough due diligence and secured a decisive outcome. Highly professional team.",
    name: "Mrs. Ifeoma Nnamdi-Okafor",
    role: "Executive Director, Real Estate Ventures",
    category: "Real Estate Law",
  },
  {
    quote:
      "What stood out was their clarity and responsiveness during our regulatory compliance audit. They provided practical legal counsel without unnecessary legal jargon.",
    name: "Engr. Babatunde Alabi",
    role: "Managing Director, Tech Infrastructure Hub",
    category: "Employment & Regulatory Counsel",
  },
];

export default function Testimonials() {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.85), behavior: "smooth" });
  };

  return (
    <section
      className="py-16 relative overflow-hidden border-t border-[#1F2933]"
      style={{ background: "#0B1F33" }}
    >
      {/* Subtle radial backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(176,141,87,0.06), transparent 60%)" }}
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-center md:text-left">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B08D57]">
              Client Endorsements
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight mt-3">
              What Our Clients Say
            </h2>
          </div>
          <div className="flex items-center justify-center md:justify-end gap-3">
            <button
              aria-label="Previous testimonial"
              onClick={() => scroll(-1)}
              className="p-3 rounded-full transition-all duration-200 hover:border-[#B08D57] bg-[#1F2933] text-white border border-[#D9D6CE]/20 cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => scroll(1)}
              className="p-3 rounded-full transition-all duration-200 hover:border-[#B08D57] bg-[#1F2933] text-white border border-[#D9D6CE]/20 cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          ref={trackRef}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="p-8 rounded-[3px] bg-[#1F2933] border border-[#D9D6CE]/15 flex flex-col justify-between hover:border-[#B08D57] transition-all duration-300"
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-[#B08D57] mb-4">
                  {[...Array(5)].map((_, sIdx) => (
                    <Star key={sIdx} size={16} fill="currentColor" />
                  ))}
                </div>

                <blockquote className="text-base leading-relaxed font-sans text-[#F8F7F3]/90 mb-6 italic">
                  "{t.quote}"
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#F8F7F3]/10">
                <div className="font-serif font-bold text-base text-white">{t.name}</div>
                <div className="text-xs font-sans text-[#F8F7F3]/60">{t.role}</div>
                <div className="text-xs font-mono text-[#B08D57] mt-1">{t.category}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
