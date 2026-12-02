import { Link } from "react-router-dom";
import { useFirmConfig } from "../config/firmConfig";
import { Sparkles } from "lucide-react";

export default function Footer() {
  const firm = useFirmConfig();
  return (
    <footer
      className="border-t pt-12 text-[#F8F7F3]/75"
      style={{ background: "#0B1F33", borderColor: "#1F2933" }}
    >
      {/* Top Grid */}
      <div
        className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b text-center md:text-left"
        style={{ borderColor: "#1F2933" }}
      >
        {/* Brand Column */}
        <div>
          {firm.isPersonalized ? (
            <span className="font-serif text-[20px] font-bold tracking-[0.03em] text-[#F8F7F3]">
              {firm.name.toUpperCase()}
            </span>
          ) : (
            <span className="font-serif text-[20px] font-bold tracking-[0.03em] text-[#F8F7F3]">
              STERLING<span className="text-[#B08D57]"> CHAMBERS</span>
            </span>
          )}
          <p className="mt-4 text-[14px] leading-[1.7] max-w-[280px] mx-auto md:mx-0 text-[#F8F7F3]/70">
            {firm.tagline}
          </p>
          <div className="flex justify-center md:justify-start gap-2.5 mt-6">
            {[
              { href: firm.socials.linkedin, label: "LinkedIn", text: "in" },
              { href: firm.socials.twitter, label: "Twitter", text: "X" },
              { href: firm.socials.facebook, label: "Facebook", text: "f" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[13px] border border-white/20 text-white/80 hover:border-[#B08D57] hover:text-[#B08D57] transition-all duration-200"
              >
                {s.text}
              </a>
            ))}
          </div>
        </div>

        {/* Firm Links */}
        <div>
          <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#B08D57] font-medium mb-5">
            Firm
          </h4>
          <div className="flex flex-col gap-3">
            {[
              { to: "/law-firm/about", label: "About Us" },
              { to: "/law-firm/attorneys", label: "Attorneys" },
              { to: "/law-firm/practice-areas", label: "Practice Areas" },
              { to: "/law-firm/insights", label: "Insights" },
              { to: "/law-firm/contact", label: "Contact" },
            ].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-[14px] text-[#F8F7F3]/70 hover:text-[#B08D57] transition-colors duration-200"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Practice Areas */}
        <div>
          <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#B08D57] font-medium mb-5">
            Practice Areas
          </h4>
          <div className="flex flex-col gap-3">
            {[
              "Corporate Law",
              "Litigation",
              "Real Estate",
              "Family Law",
              "Employment Law",
              "Criminal Defense",
            ].map((area) => (
              <Link
                key={area}
                to="/law-firm/practice-areas"
                className="text-[14px] text-[#F8F7F3]/70 hover:text-[#B08D57] transition-colors duration-200"
              >
                {area}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#B08D57] font-medium mb-5">
            Contact
          </h4>
          <div className="flex flex-col gap-3 text-[14px] text-[#F8F7F3]/70">
            <p className="leading-[1.55]">{firm.address}</p>
            <a
              href={`tel:${firm.phoneRaw}`}
              className="hover:text-[#B08D57] transition-colors duration-200"
            >
              {firm.phone}
            </a>
            <a
              href={`mailto:${firm.email}`}
              className="hover:text-[#B08D57] transition-colors duration-200"
            >
              {firm.email}
            </a>
            <p className="text-xs text-[#F8F7F3]/50 mt-1">{firm.officeHours}</p>
          </div>
        </div>
      </div>

      {/* Demo Customization Banner (hidden on personalized client previews) */}
      {!firm.isPersonalized && (
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 py-5 border-b border-[#1F2933] bg-[#162B40]/60">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F7F3]/80">
            <div className="flex items-center gap-2 text-center sm:text-left">
              <Sparkles size={16} className="text-[#B08D57] shrink-0" />
              <span>
                <strong>Website Template Notice:</strong> You are viewing a live demonstration for {firm.name}. This complete law firm platform can be fully customized and launched for your practice.
              </span>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[3px] bg-[#B08D57] text-[#0B1F33] font-semibold text-xs hover:bg-[#C49E63] transition-colors shrink-0 no-underline"
            >
              Get This Website For Your Firm
            </Link>
          </div>
        </div>
      )}

      {/* Legal Disclaimer Box */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 py-6 border-b border-[#1F2933]">
        <p className="text-xs text-[#F8F7F3]/50 leading-relaxed font-sans text-center md:text-left">
          <strong className="text-[#F8F7F3]/70 font-mono">Legal Disclaimer: </strong>
          {firm.disclaimer}
        </p>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-3 py-6 text-[13px] text-[#F8F7F3]/45">
        <p>&copy; {new Date().getFullYear()} {firm.name}. All Rights Reserved.</p>
        <div className="flex gap-6">
          <Link to="/law-firm" className="hover:text-[#F8F7F3] transition-colors">
            Privacy Policy
          </Link>
          <Link to="/law-firm" className="hover:text-[#F8F7F3] transition-colors">
            Terms of Service
          </Link>
          <Link to="/law-firm" className="hover:text-[#F8F7F3] transition-colors">
            Disclaimer
          </Link>
        </div>
      </div>
    </footer>
  );
}
