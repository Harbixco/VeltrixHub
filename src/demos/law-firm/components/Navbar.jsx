import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useFirmConfig } from "../config/firmConfig";
import { getHeaderLogoStyle } from "../../../utils/demoPersonalization";
import { Phone, Calendar } from "lucide-react";

const LINKS = [
  { to: "/law-firm", label: "Home" },
  { to: "/law-firm/practice-areas", label: "Practice Areas" },
  { to: "/law-firm/attorneys", label: "Attorneys" },
  { to: "/law-firm/about", label: "About" },
  { to: "/law-firm/insights", label: "Insights" },
  { to: "/law-firm/contact", label: "Contact" },
];

export default function Navbar() {
  const firm = useFirmConfig();
  const logoStyle = getHeaderLogoStyle(firm.name, 19, 11);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[100] border-b transition-all duration-300 ${
        scrolled
          ? "bg-[#0B1F33]/95 backdrop-blur-[10px] shadow-[0_1px_0_rgba(217,214,206,0.12),0_4px_20px_rgba(0,0,0,0.35)]"
          : "bg-[#0B1F33]"
      } border-[#1F2933]`}
    >
      {/* Top Utility Bar (Desktop Phone & Working Hours) */}
      <div className="hidden lg:block border-b border-[#1F2933] bg-[#081726]/80 text-[#F8F7F3]/75 text-xs py-1.5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${firm.phoneRaw}`}
              className="inline-flex items-center gap-1.5 hover:text-[#B08D57] transition-colors"
            >
              <Phone size={13} className="text-[#B08D57]" />
              <span>Call Us: {firm.phone}</span>
            </a>
            <span>&bull;</span>
            <span>{firm.address}</span>
          </div>
          <div>
            <span>{firm.officeHours}</span>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 flex items-center justify-between h-20">
        {/* Brand */}
        <Link
          to="/law-firm"
          className="flex items-center gap-2.5 text-white no-underline"
          onClick={() => setOpen(false)}
        >
          <span className="text-[#B08D57]" aria-hidden="true">
            <svg viewBox="0 0 40 40" width="30" height="30">
              <path
                d="M20 4 L34 11 V19 C34 27.5 28 33.5 20 36 C12 33.5 6 27.5 6 19 V11 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path d="M20 12 V27 M14 16 H26" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
          <span
            className="font-serif text-[19px] font-bold tracking-[0.03em] text-white leading-tight truncate max-w-[210px] sm:max-w-[280px] md:max-w-[320px]"
            style={logoStyle}
          >
            {firm.isPersonalized ? (
              firm.name
            ) : (
              <>
                STERLING<span className="text-[#B08D57]"> CHAMBERS</span>
              </>
            )}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/law-firm"}
              className={({ isActive }) =>
                `relative font-sans text-[14px] font-medium py-1.5 transition-colors duration-200 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#B08D57] after:transition-all after:duration-200 ${
                  isActive
                    ? "!text-[#B08D57] font-semibold after:w-full"
                    : "!text-white hover:text-[#B08D57] after:w-0 hover:after:w-full"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={`tel:${firm.phoneRaw}`}
            className="lg:hidden text-white hover:text-[#B08D57] p-2 transition-colors"
            title={`Call ${firm.phone}`}
          >
            <Phone size={18} />
          </a>
          <Link
            to="/law-firm/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F8F7F3] hover:bg-[#B08D57] text-[#0B1F33] hover:text-white text-[13.5px] font-semibold rounded-[3px] transition-all duration-200 shadow-sm"
          >
            <Calendar size={15} />
            Schedule Consultation
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 bg-transparent border-none p-0 cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={`block h-[1.5px] w-full bg-[#F8F7F3] transition-transform duration-250 ${
              open ? "translate-y-[6.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-full bg-[#F8F7F3] transition-opacity duration-250 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[1.5px] w-full bg-[#F8F7F3] transition-transform duration-250 ${
              open ? "-translate-y-[6.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[#0B1F33] border-b border-[#1F2933] ${
          open ? "max-h-[480px]" : "max-h-0"
        }`}
      >
        {LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.to === "/law-firm"}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `block px-6 py-3.5 font-sans text-[15px] font-medium border-t border-[#1F2933] transition-colors ${
                isActive
                  ? "text-[#B08D57] bg-[#1F2933]"
                  : "text-[#F8F7F3]/80 hover:text-white hover:bg-[#1F2933]"
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
        <div className="px-6 py-4 border-t border-[#1F2933] flex flex-col gap-3">
          <a
            href={`tel:${firm.phoneRaw}`}
            className="inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 bg-[#1F2933] text-white border border-[#D9D6CE]/20 text-sm font-semibold rounded-[3px]"
          >
            <Phone size={16} className="text-[#B08D57]" />
            Call {firm.phone}
          </a>
          <Link
            to="/law-firm/contact"
            className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 bg-[#F8F7F3] hover:bg-[#B08D57] text-[#0B1F33] hover:text-white text-sm font-semibold rounded-[3px] transition-all duration-200"
            onClick={() => setOpen(false)}
          >
            <Calendar size={16} />
            Schedule Consultation
          </Link>
        </div>
      </div>
    </header>
  );
}
