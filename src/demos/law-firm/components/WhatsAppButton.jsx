import { useFirmConfig } from "../config/firmConfig";

export default function WhatsAppButton() {
  const firm = useFirmConfig();
  const cleanDigits = String(firm.whatsapp || "").replace(/[^\d]/g, "");
  const href = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(firm.whatsappMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="hidden md:flex fixed right-5 bottom-6 z-[200] items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-white font-semibold text-xs shadow-[0_8px_24px_rgba(37,211,102,0.35)] hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_12px_28px_rgba(37,211,102,0.45)] transition-all duration-250 group cursor-pointer"
      aria-label={`WhatsApp Us - Chat with ${firm.name}`}
    >
      <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor" aria-hidden="true">
        <path d="M16.02 3C9.4 3 4 8.36 4 14.98c0 2.35.65 4.55 1.78 6.44L4 29l7.75-1.72a12.9 12.9 0 0 0 4.27.73h.01c6.62 0 12.02-5.36 12.02-11.98C28.05 8.4 22.65 3 16.02 3zm0 21.8h-.01a10 10 0 0 1-5.1-1.4l-.37-.22-4.6 1.02 1.03-4.48-.24-.38a9.9 9.9 0 0 1-1.52-5.36c0-5.48 4.46-9.94 9.83-9.94 2.63 0 5.1 1.02 6.96 2.88a9.79 9.79 0 0 1 2.88 6.96c0 5.48-4.47 9.92-9.86 9.92zm5.4-7.42c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.66.15-.2.3-.76.96-.94 1.16-.17.2-.34.22-.64.07-.3-.15-1.26-.46-2.4-1.48a9 9 0 0 1-1.66-2.06c-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.91-2.19-.24-.57-.48-.5-.66-.5-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.75-.72 2-1.41.24-.7.24-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
      </svg>
      <span>WhatsApp Us</span>
      <span
        className="absolute inset-0 rounded-full border-2 border-[#25D366] pointer-events-none"
        style={{ animation: "wa-pulse 2.2s ease-out infinite" }}
        aria-hidden="true"
      />
    </a>
  );
}
