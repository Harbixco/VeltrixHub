import { Link } from "react-router-dom";
import { useFirmConfig } from "../config/firmConfig";
import { Phone, Calendar, MessageCircle } from "lucide-react";

export default function MobileStickyBar() {
  const firm = useFirmConfig();
  const cleanDigits = String(firm.whatsapp || "").replace(/[^\d]/g, "");
  const waHref = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(firm.whatsappMessage)}`;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[150] bg-[#0B1F33]/95 backdrop-blur-md border-t border-[#1F2933] px-3 py-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.4)] flex items-center justify-around gap-2 text-white">
      <a
        href={`tel:${firm.phoneRaw}`}
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2 bg-[#1F2933] border border-[#D9D6CE]/20 rounded-[3px] text-xs font-semibold text-white active:bg-[#B08D57]"
      >
        <Phone size={14} className="text-[#B08D57]" />
        <span>Call Now</span>
      </a>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2 bg-[#25D366] rounded-[3px] text-xs font-semibold text-white active:opacity-90"
      >
        <MessageCircle size={14} />
        <span>WhatsApp</span>
      </a>

      <Link
        to="/law-firm/contact"
        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2 bg-[#B08D57] rounded-[3px] text-xs font-semibold text-white active:bg-[#0B1F33]"
      >
        <Calendar size={14} />
        <span>Consultation</span>
      </Link>
    </div>
  );
}
