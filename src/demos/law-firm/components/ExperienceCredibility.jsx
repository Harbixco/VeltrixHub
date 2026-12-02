import { Link } from "react-router-dom";
import { Shield, Scale, Award, FileCheck2 } from "lucide-react";

export default function ExperienceCredibility() {
  const points = [
    {
      title: "Extensive Experience",
      desc: "Over 15 years representing corporate bodies, high-net-worth individuals, and institutional clients in complex legal matters.",
      icon: Award
    },
    {
      title: "Strategic Representation",
      desc: "Tailored legal strategies engineered to mitigate risk, protect assets, and achieve practical resolution before trial or during negotiations.",
      icon: Scale
    },
    {
      title: "Personalized Service",
      desc: "Direct access to lead legal counsel, maintaining high accessibility and customized attention for every client file.",
      icon: Shield
    },
    {
      title: "Strong Advocacy",
      desc: "Relentless protection of client rights in corporate transactions, administrative hearings, and court proceedings.",
      icon: FileCheck2
    }
  ];

  return (
    <section className="py-16 bg-[#0B1F33] text-white border-t border-b border-[#1F2933]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-center">
          
          <div>
            <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
              Proven Capability
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-3 tracking-tight">
              Experience That Speaks for Itself
            </h2>
            <p className="font-sans text-base sm:text-lg text-[#F8F7F3]/75 mt-4 leading-relaxed">
              Our firm's reputation rests on years of rigorous legal work, technical proficiency, and unyielding fidelity to our clients' best interests across all practice domains.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/law-firm/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-[3px] bg-[#F8F7F3] !text-[#0B1F33] font-semibold text-sm hover:bg-[#B08D57] hover:text-white transition-all duration-200"
              >
                Schedule Consultation
              </Link>
              <Link
                to="/law-firm/practice-areas"
                className="inline-flex items-center justify-center px-6 py-3 rounded-[3px] bg-transparent text-white border border-[#D9D6CE]/30 hover:border-[#B08D57] hover:text-[#B08D57] font-semibold text-sm transition-all duration-200"
              >
                Explore Practice Areas
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {points.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="bg-[#1F2933] border border-[#D9D6CE]/15 rounded-[3px] p-6 hover:border-[#B08D57] transition-colors"
                >
                  <div className="w-10 h-10 rounded bg-[#0B1F33] text-[#B08D57] flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-white mb-2">
                    {p.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#F8F7F3]/70 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
