import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Mail, Search } from "lucide-react";
import { PEOPLE_DATA } from "../data/peopleData.js";
import PersonModal from "../components/PersonModal.jsx";
import { useFirmConfig } from "../config/firmConfig.js";

function LinkedinIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.68 1.68 0 1 0 1.68 1.68 1.68 1.68 0 0 0-1.68-1.68Z" />
    </svg>
  );
}

const CATEGORIES = ["All", "Partners", "Senior Associates", "Associates"];

export default function OurPeople() {
  const firm = useFirmConfig();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPerson, setSelectedPerson] = useState(null);

  const filteredPeople = useMemo(() => {
    return PEOPLE_DATA.filter((person) => {
      const matchesCategory =
        activeCategory === "All" || person.category === activeCategory;
      const matchesSearch =
        person.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        person.focus.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <>
      {/* Page Hero */}
      <section className="relative py-10 text-white overflow-hidden border-b"
        style={{ background: "#0B1F33", borderColor: "#1F2933" }}>
        <div className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=2000&q=80")' }} />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to top, #0B1F33 0%, rgba(11,31,51,0.88) 60%, rgba(11,31,51,0.70) 100%)" }} />
        {/* Gold accent line at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px]"
          style={{ background: "linear-gradient(to right, transparent, rgba(176,141,87,0.30), transparent)" }} />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57] before:content-[''] before:w-[22px] before:h-[1px] before:bg-[#B08D57] before:inline-block before:shrink-0 mb-3">
            Sterling Chambers Team
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-4 mt-3">
            Our People
          </h1>
          <p className="text-base sm:text-xl max-w-3xl leading-relaxed font-sans"
            style={{ color: "rgba(248,247,243,0.80)" }}>
            A legal collective of Senior Advocates of Nigeria, experienced partners, and strategic advisers dedicated to safeguarding your commercial and personal interests.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="py-8 border-b" style={{ background: "#1F2933", borderColor: "rgba(217,214,206,0.12)" }}>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            {/* Category Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className="px-5 py-2.5 rounded-[3px] text-xs font-mono tracking-wider transition-all duration-300"
                  style={
                    activeCategory === category
                      ? { background: "#B08D57", color: "#0B1F33", fontWeight: 700 }
                      : { background: "rgba(11,31,51,0.60)", color: "rgba(248,247,243,0.80)", border: "1px solid rgba(217,214,206,0.20)" }
                  }>
                  {category}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2" size={16}
                style={{ color: "rgba(248,247,243,0.50)" }} />
              <input
                type="text"
                placeholder="Search attorney or practice..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm transition-colors"
                style={{
                  background: "#0B1F33",
                  border: "1px solid rgba(217,214,206,0.25)",
                  borderRadius: "3px",
                  color: "#F8F7F3",
                  outline: "none"
                }}
                onFocus={e => { e.currentTarget.style.borderColor = "#B08D57"; }}
                onBlur={e => { e.currentTarget.style.borderColor = "rgba(217,214,206,0.25)"; }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* People Grid */}
      <section className="py-16 min-h-[500px]" style={{ background: "#F8F7F3" }}>
        <div className="container mx-auto px-4 sm:px-6">
          {filteredPeople.length === 0 ? (
            <div className="text-center py-20 rounded-[3px] border border-[#D9D6CE]"
              style={{ background: "#FFFFFF" }}>
              <p className="text-lg font-sans" style={{ color: "#52606D" }}>
                No team members match your criteria.
              </p>
              <button
                onClick={() => { setActiveCategory("All"); setSearchQuery(""); }}
                className="mt-4 px-5 py-2 text-xs font-bold rounded-[3px]"
                style={{ background: "#0B1F33", color: "#FFFFFF" }}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPeople.map((person) => (
                <div
                  key={person.id}
                  onClick={() => setSelectedPerson(person)}
                  className="group cursor-pointer rounded-[3px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
                  style={{ background: "#FFFFFF", border: "1px solid #D9D6CE", boxShadow: "0 2px 8px rgba(11,31,51,0.05)" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "#B08D57"; e.currentTarget.style.boxShadow = "0 8px 30px rgba(11,31,51,0.10)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "#D9D6CE"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(11,31,51,0.05)"; }}>
                  {/* Photo Frame */}
                  <div className="relative aspect-[4/5] overflow-hidden" style={{ background: "#0B1F33" }}>
                    <img
                      src={person.image}
                      alt={person.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 transition-opacity"
                      style={{ background: "linear-gradient(to top, rgba(11,31,51,0.75) 0%, transparent 60%)" }} />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 text-xs font-mono rounded-[3px] backdrop-blur-sm"
                        style={{ background: "rgba(11,31,51,0.90)", color: "#B08D57", border: "1px solid rgba(176,141,87,0.30)" }}>
                        {person.category}
                      </span>
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-serif font-bold transition-colors mb-1 group-hover:text-[#B08D57]"
                        style={{ color: "#0B1F33" }}>
                        {person.name}
                      </h3>
                      <p className="text-xs font-sans font-semibold mb-3" style={{ color: "#B08D57" }}>
                        {person.title}
                      </p>
                      <div className="inline-block px-2.5 py-1 rounded-[3px] text-[11px] font-mono mb-4"
                        style={{ background: "rgba(11,31,51,0.06)", color: "#0B1F33", border: "1px solid #D9D6CE" }}>
                        {person.qualifications}
                      </div>
                      <p className="text-xs leading-relaxed line-clamp-3 mb-4 font-sans" style={{ color: "#52606D" }}>
                        {person.bio}
                      </p>
                    </div>

                    <div className="pt-4 flex items-center justify-between"
                      style={{ borderTop: "1px solid #D9D6CE" }}>
                      <span className="text-xs font-mono group-hover:underline" style={{ color: "#B08D57" }}>
                        Full Profile & Biography &rarr;
                      </span>
                      <div className="flex items-center gap-2" style={{ color: "#52606D" }}>
                        <a
                          href={`mailto:${person.email}`}
                          onClick={(e) => e.stopPropagation()}
                          className="transition-colors p-1 hover:text-[#0B1F33]"
                          aria-label="Email">
                          <Mail size={16} />
                        </a>
                        <a
                          href={person.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="transition-colors p-1 hover:text-[#0B1F33]"
                          aria-label="LinkedIn">
                          <LinkedinIcon size={16} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-10 border-t text-center" style={{ background: "#0B1F33", borderColor: "#1F2933" }}>
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
            Need Legal Counsel in Nigeria?
          </h2>
          <p className="text-base sm:text-lg mb-8 font-sans" style={{ color: "rgba(248,247,243,0.78)" }}>
            Connect directly with our senior partners and legal counsel to discuss your corporate or private legal matter.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/law-firm/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3 font-sans font-semibold text-[14px] tracking-[0.02em] rounded-[3px] bg-[#F8F7F3] text-[#0B1F33] hover:bg-[#B08D57] hover:text-white transition-all duration-200 shadow-md">
              Book a Consultation
            </Link>
            <a
              href={`tel:${firm.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 font-sans font-semibold text-[14px] tracking-[0.02em] rounded-[3px] bg-transparent border !text-white border-[#D9D6CE]/30 hover:border-[#B08D57] hover:text-[#B08D57] transition-all duration-200">
              Call Our Offices
            </a>
          </div>
        </div>
      </section>

      {/* Modal Profile */}
      <PersonModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </>
  );
}
