import { useState } from "react";
import { FIRM_CONFIG } from "../config/firmConfig";
import { ChevronDown } from "lucide-react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-16 bg-[#F8F7F3] border-b border-[#D9D6CE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
            Common Questions
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F33] mt-3 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#52606D] mt-3">
            Find answers to common questions about engaging our firm and scheduling consultations.
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto divide-y divide-[#D9D6CE] border-t border-b border-[#D9D6CE]">
          {FIRM_CONFIG.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full text-left flex items-center justify-between gap-4 py-2 bg-transparent border-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${idx}`}
                  id={`faq-button-${idx}`}
                >
                  <span className="font-serif text-lg font-bold text-[#0B1F33]">
                    {faq.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full bg-[#0B1F33]/5 text-[#0B1F33] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[#0B1F33] text-white" : ""
                    }`}
                  >
                    <ChevronDown size={18} />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-button-${idx}`}
                    className="pt-2 pb-4 text-[#52606D] font-sans text-sm sm:text-base leading-relaxed pr-8"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
