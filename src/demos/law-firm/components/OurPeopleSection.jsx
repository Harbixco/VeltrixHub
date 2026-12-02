import { Link } from "react-router-dom";
import { ArrowRight, User } from "lucide-react";
import { PEOPLE_DATA as people } from "../data/peopleData";

export default function OurPeopleSection({ onPersonClick }) {
  const featured = people.slice(0, 4);

  return (
    <section className="py-16 bg-[#FFFFFF] border-t border-b border-[#D9D6CE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-center md:text-left">
          <div>
            <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
              Legal Practitioners
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0B1F33] tracking-tight mt-3">
              Meet Our Attorneys
            </h2>
            <p className="mt-3 text-base sm:text-lg max-w-xl mx-auto md:mx-0 text-[#52606D] font-sans">
              Experienced legal practitioners bringing technical rigor, academic excellence, and decisive advocacy to your matter.
            </p>
          </div>
          <Link
            to="/law-firm/attorneys"
            className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-sm rounded-[3px] border border-[#D9D6CE] text-[#0B1F33] hover:border-[#0B1F33] transition-all duration-200 self-center md:self-auto"
          >
            All Attorneys
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((person) => (
            <div
              key={person.id}
              onClick={() => onPersonClick && onPersonClick(person)}
              className="bg-[#F8F7F3] border border-[#D9D6CE] rounded-[3px] overflow-hidden flex flex-col justify-between group cursor-pointer hover:border-[#B08D57] hover:shadow-[0_6px_20px_rgba(11,31,51,0.06)] transition-all duration-300"
            >
              <div>
                {/* Photo Frame */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#0B1F33]">
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-5xl font-serif text-[#B08D57]">
                      {person.name.charAt(0)}
                    </div>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 text-[11px] font-mono rounded-[3px] bg-[#0B1F33]/90 text-[#B08D57] border border-[#B08D57]/30 backdrop-blur-sm">
                      {person.title.split("\u00B7")[0]}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="text-lg font-serif font-bold text-[#0B1F33] group-hover:text-[#B08D57] transition-colors mb-1">
                    {person.name}
                  </h3>
                  <p className="text-xs font-mono font-semibold text-[#B08D57] mb-2 uppercase tracking-wide">
                    {person.title}
                  </p>
                  <p className="text-xs font-sans text-[#52606D] line-clamp-2 leading-relaxed mb-3">
                    {person.focus}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-1 border-t border-[#D9D6CE]/60">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (onPersonClick) onPersonClick(person);
                  }}
                  className="w-full text-left inline-flex items-center justify-between text-xs font-mono font-semibold uppercase tracking-wider text-[#0B1F33] group-hover:text-[#B08D57] bg-transparent border-none p-0 cursor-pointer"
                >
                  <span>View Profile</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
