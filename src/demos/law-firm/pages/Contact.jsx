import { useState } from "react";
import { FIRM_CONFIG, useFirmConfig } from "../config/firmConfig";
import { Phone, Mail, MapPin, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const firm = useFirmConfig();
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState("idle");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    console.log("Consultation request submitted:", form);
    setStatus("sent");
  };

  return (
    <>
      {/* Hero */}
      <section
        className="py-14 bg-[#0B1F33] text-white border-b border-[#1F2933]"
        style={{ backgroundImage: "radial-gradient(ellipse at 85% 10%, rgba(176, 141, 87, 0.08), transparent 50%)" }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
          <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
            Schedule Consultation
          </span>
          <h1 className="text-white font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 max-w-[720px] tracking-tight">
            Let's Discuss Your Legal Matter
          </h1>
          <p className="text-[#F8F7F3]/80 font-sans text-base sm:text-lg mt-4 max-w-[580px] leading-relaxed">
            Whether you need legal advice, representation or simply want to understand your options, our team is ready to listen.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-[#F8F7F3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-14">
          
          {/* Firm Details */}
          <div>
            <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
              Chambers & Contact
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F33] mt-3 tracking-tight mb-8">
              We're Ready to Assist You
            </h2>

            <div className="space-y-0 border-b border-[#D9D6CE]">
              
              <div className="flex gap-4 py-5 border-t border-[#D9D6CE]">
                <div className="w-[42px] h-[42px] rounded-full bg-[#0B1F33] text-[#B08D57] border border-[#B08D57]/25 flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-bold text-[#0B1F33] mb-1">Telephone</h3>
                  <a href={`tel:${firm.phoneRaw}`} className="text-sm text-[#52606D] hover:text-[#0B1F33] transition-colors font-medium">
                    {firm.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 py-5 border-t border-[#D9D6CE]">
                <div className="w-[42px] h-[42px] rounded-full bg-[#0B1F33] text-[#B08D57] border border-[#B08D57]/25 flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-bold text-[#0B1F33] mb-1">Email Inquiry</h3>
                  <a href={`mailto:${firm.email}`} className="text-sm text-[#52606D] hover:text-[#0B1F33] transition-colors font-medium">
                    {firm.email}
                  </a>
                </div>
              </div>

              <div className="flex gap-4 py-5 border-t border-[#D9D6CE]">
                <div className="w-[42px] h-[42px] rounded-full bg-[#0B1F33] text-[#B08D57] border border-[#B08D57]/25 flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-bold text-[#0B1F33] mb-1">Chambers Address</h3>
                  <p className="text-sm text-[#52606D]">{firm.address}</p>
                </div>
              </div>

              <div className="flex gap-4 py-5 border-t border-[#D9D6CE]">
                <div className="w-[42px] h-[42px] rounded-full bg-[#0B1F33] text-[#B08D57] border border-[#B08D57]/25 flex items-center justify-center shrink-0">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-[15px] font-bold text-[#0B1F33] mb-1">Office Hours</h3>
                  <p className="text-sm text-[#52606D]">{firm.officeHours}</p>
                </div>
              </div>

            </div>

            <div className="mt-8 bg-white border border-[#D9D6CE] p-5 rounded-[3px] flex items-center gap-3 text-xs text-[#52606D]">
              <ShieldCheck size={20} className="text-[#B08D57] shrink-0" />
              <span>All consultations and preliminary communications are strictly confidential under attorney-client privilege.</span>
            </div>
          </div>

          {/* Consultation Request Form */}
          <form
            className="bg-white border border-[#D9D6CE] rounded-[3px] p-7 sm:p-10 shadow-[0_4px_20px_rgba(11,31,51,0.05)]"
            onSubmit={onSubmit}
          >
            {status === "sent" ? (
              <div className="py-12 text-center text-[15px] text-[#52606D]">
                <CheckCircle2 size={48} className="text-[#B08D57] mx-auto mb-4" />
                <h3 className="font-serif text-2xl font-bold text-[#0B1F33] mb-2">Request Received</h3>
                <p className="max-w-sm mx-auto text-sm leading-relaxed">
                  Thank you. Your consultation request has been logged with our intake desk. A member of our legal team will contact you shortly.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <h2 className="font-serif text-2xl font-bold text-[#0B1F33] mb-1">
                  Request a Consultation
                </h2>
                <p className="text-xs text-[#52606D] font-sans mb-4">
                  Please provide details about your situation to help us route your request to the right attorney.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="text-[13px] font-semibold text-[#0B1F33] mb-2 block">
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      required
                      value={form.name}
                      onChange={onChange}
                      placeholder="e.g. John Doe"
                      className="w-full border border-[#D9D6CE] rounded-[3px] px-3.5 py-3 font-sans text-[14.5px] bg-[#F8F7F3] text-[#1F2933] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#0B1F33]/10 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-[13px] font-semibold text-[#0B1F33] mb-2 block">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      required
                      value={form.phone}
                      onChange={onChange}
                      placeholder="+234..."
                      className="w-full border border-[#D9D6CE] rounded-[3px] px-3.5 py-3 font-sans text-[14.5px] bg-[#F8F7F3] text-[#1F2933] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#0B1F33]/10 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="text-[13px] font-semibold text-[#0B1F33] mb-2 block">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={onChange}
                    placeholder="you@example.com"
                    className="w-full border border-[#D9D6CE] rounded-[3px] px-3.5 py-3 font-sans text-[14.5px] bg-[#F8F7F3] text-[#1F2933] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#0B1F33]/10 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="text-[13px] font-semibold text-[#0B1F33] mb-2 block">
                    Practice Area *
                  </label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={onChange}
                    className="w-full border border-[#D9D6CE] rounded-[3px] px-3.5 py-3 font-sans text-[14.5px] bg-[#F8F7F3] text-[#1F2933] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#0B1F33]/10 transition-all"
                  >
                    <option value="" disabled>Select a practice area</option>
                    {FIRM_CONFIG.practiceAreas.map((pa) => (
                      <option key={pa.id} value={pa.title}>{pa.title}</option>
                    ))}
                    <option value="General Inquiry">General Legal Counsel</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="text-[13px] font-semibold text-[#0B1F33] mb-2 block">
                    Message / Case Description *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    value={form.message}
                    onChange={onChange}
                    placeholder="Briefly describe your legal matter..."
                    className="w-full border border-[#D9D6CE] rounded-[3px] px-3.5 py-3 font-sans text-[14.5px] bg-[#F8F7F3] text-[#1F2933] focus:outline-none focus:border-[#0B1F33] focus:ring-2 focus:ring-[#0B1F33]/10 min-h-[120px] resize-y transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 font-sans font-semibold text-[14px] tracking-[0.02em] rounded-[3px] bg-[#0B1F33] text-white border border-[#0B1F33] hover:bg-[#B08D57] hover:border-[#B08D57] transition-all duration-200 cursor-pointer"
                >
                  Request a Consultation
                </button>

                <p className="text-[12px] text-[#52606D] text-center pt-1 font-mono">
                  Your information is treated confidentially.
                </p>
              </div>
            )}
          </form>

        </div>
      </section>
    </>
  );
}
