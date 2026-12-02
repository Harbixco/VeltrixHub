import { X, Mail, Phone, ExternalLink } from "lucide-react";

export default function PersonModal({ person, onClose }) {
  if (!person) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: "rgba(11, 31, 51, 0.85)", backdropFilter: "blur(6px)" }}
      onClick={handleBackdropClick}>
      <div className="relative w-full max-w-2xl rounded-[3px] overflow-hidden shadow-2xl"
        style={{ background: "#F8F7F3", maxHeight: "90vh", overflowY: "auto" }}>

        {/* Top Banner */}
        <div className="relative h-36 flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #0B1F33 0%, #1F2933 100%)" }}>
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "linear-gradient(to right, #B08D57 1px, transparent 1px), linear-gradient(to bottom, #B08D57 1px, transparent 1px)", backgroundSize: "2rem 2rem" }} />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
            style={{ background: "rgba(248,247,243,0.12)", color: "rgba(248,247,243,0.9)", border: "1px solid rgba(248,247,243,0.15)" }}>
            <X size={18} />
          </button>
          {/* Gold accent bar */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px]"
            style={{ background: "linear-gradient(to right, transparent, #B08D57, transparent)" }} />
        </div>

        {/* Avatar */}
        <div className="absolute top-16 left-8">
          {person.image ? (
            <img src={person.image} alt={person.name}
              className="w-36 h-36 rounded-[3px] object-cover object-top"
              style={{ border: "3px solid #F8F7F3", boxShadow: "0 4px 20px rgba(11,31,51,0.18)" }} />
          ) : (
            <div className="w-36 h-36 rounded-[3px] flex items-center justify-center text-5xl font-serif font-bold"
              style={{ background: "linear-gradient(160deg, #0B1F33, #1F2933)", color: "#B08D57", border: "3px solid #F8F7F3", boxShadow: "0 4px 20px rgba(11,31,51,0.18)" }}>
              {person.name.charAt(0)}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="pt-24 px-8 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold" style={{ color: "#0B1F33" }}>
                {person.name}
              </h2>
              <p className="text-sm font-mono font-semibold uppercase tracking-wider mt-1" style={{ color: "#B08D57" }}>
                {person.role}
              </p>
              {person.specialization && (
                <p className="text-sm mt-1 font-sans" style={{ color: "#52606D" }}>{person.specialization}</p>
              )}
            </div>
            {/* Contact Icons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {person.email && (
                <a href={`mailto:${person.email}`}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{ background: "rgba(11,31,51,0.06)", color: "#0B1F33", border: "1px solid #D9D6CE" }}>
                  <Mail size={16} />
                </a>
              )}
              {person.phone && (
                <a href={`tel:${person.phone}`}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{ background: "rgba(11,31,51,0.06)", color: "#0B1F33", border: "1px solid #D9D6CE" }}>
                  <Phone size={16} />
                </a>
              )}
              {person.linkedin && (
                <a href={person.linkedin} target="_blank" rel="noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{ background: "rgba(11,31,51,0.06)", color: "#0B1F33", border: "1px solid #D9D6CE" }}>
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
          </div>

          {/* Divider */}
          <div className="h-px mb-6" style={{ background: "#D9D6CE" }} />

          {/* Bio */}
          {person.bio && (
            <div className="mb-6">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-widest mb-3" style={{ color: "#B08D57" }}>Profile</h3>
              <p className="text-sm leading-relaxed font-sans" style={{ color: "#52606D" }}>{person.bio}</p>
            </div>
          )}

          {/* Education */}
          {person.education && person.education.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-widest mb-3" style={{ color: "#B08D57" }}>Education</h3>
              <ul className="space-y-2">
                {person.education.map((edu, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#B08D57" }} />
                    <span className="text-sm font-sans" style={{ color: "#52606D" }}>{edu}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Expertise */}
          {person.expertise && person.expertise.length > 0 && (
            <div className="mb-6">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-widest mb-3" style={{ color: "#B08D57" }}>Areas of Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {person.expertise.map((skill, i) => (
                  <span key={i} className="text-xs px-3 py-1 rounded-[3px] font-sans"
                    style={{ background: "#FFFFFF", color: "#0B1F33", border: "1px solid #D9D6CE" }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Admissions */}
          {person.admissions && (
            <div>
              <h3 className="text-xs font-mono font-semibold uppercase tracking-widest mb-3" style={{ color: "#B08D57" }}>Court Admissions</h3>
              <p className="text-sm font-sans" style={{ color: "#52606D" }}>{person.admissions}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
