import { useDemoClient } from "../../../utils/demoPersonalization";

export const FIRM_CONFIG = {
  name: "Sterling Chambers",
  tagline: "Precision Counsel. Decisive Legal Advocacy.",
  phone: "+234 808 709 8270",
  phoneRaw: "+2348087098270",
  whatsapp: "+2348087098270",
  whatsappMessage: "Hello Sterling Chambers, I would like to schedule a legal consultation.",
  email: "officialveltrixhub@gmail.com",
  address: "12 Adeola Odeku Street, Victoria Island, Lagos, Nigeria",
  officeHours: "Monday – Friday, 8:00 AM – 6:00 PM WAT",
  
  socials: {
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
    facebook: "https://facebook.com",
  },

  disclaimer: "The information provided on this website is for general informational purposes only and should not be considered legal advice. Viewing this website or contacting the firm does not establish an attorney-client relationship.",
  
  trustBadges: [
    "Experienced Legal Counsel",
    "Personalized Representation",
    "Confidential Consultation",
    "Client-Focused Service"
  ],

  trustStats: [
    { label: "Years of Experience", value: "15+", description: "Proven track record in high-stakes legal matters" },
    { label: "Clients Represented", value: "500+", description: "Serving individuals, families & enterprises" },
    { label: "Client Satisfaction", value: "98%", description: "Dedicated to clear communication & results" },
    { label: "Confidentiality", value: "100%", description: "Strict attorney-client privilege maintained" }
  ],

  whyChooseUs: [
    {
      title: "Experienced Counsel",
      description: "Our legal team combines extensive courtroom practice with strategic statutory advisory to safeguard your interests."
    },
    {
      title: "Personalized Attention",
      description: "Every client matter receives tailored strategies designed for specific objectives, rather than standard legal templates."
    },
    {
      title: "Clear Communication",
      description: "We communicate in straightforward terms, keeping you fully informed on case progression, options, and fee structures."
    },
    {
      title: "Results-Focused Representation",
      description: "Whether in negotiations, regulatory compliance, or litigation, we champion your position with decisive advocacy."
    }
  ],

  practiceAreas: [
    {
      id: "corporate-commercial",
      code: "01",
      title: "Corporate & Commercial Law",
      shortDesc: "Strategic legal counsel for businesses, contracts, transactions and commercial disputes.",
      fullDesc: "Comprehensive advisory for businesses — from company incorporation to cross-border transactions, regulatory compliance, joint ventures, and governance.",
      items: [
        "Company formation & CAC regulatory filings",
        "Mergers, acquisitions & corporate restructuring",
        "Commercial contract drafting, review & negotiations",
        "Corporate governance & SEC compliance"
      ]
    },
    {
      id: "litigation-dispute",
      code: "02",
      title: "Litigation & Dispute Resolution",
      shortDesc: "Strong representation in civil and commercial disputes before state and federal courts.",
      fullDesc: "Assertive courtroom representation and alternative dispute resolution across commercial, civil, tax, and contractual litigation.",
      items: [
        "Civil & commercial litigation at High Court, Appeal & Supreme Court",
        "Domestic & ICC commercial arbitration",
        "Debt recovery & judgment enforcement",
        "Pre-litigation risk analysis & dispute mediation"
      ]
    },
    {
      id: "real-estate",
      code: "03",
      title: "Real Estate Law",
      shortDesc: "Legal guidance for property transactions, title perfection, development and land disputes.",
      fullDesc: "Protecting property assets through bulletproof title verification, Governor's Consent perfection, acquisitions, and land dispute resolution.",
      items: [
        "Land title verification & due diligence searches",
        "Perfection of title & Governor's Consent processing",
        "Commercial & residential property acquisition contracts",
        "Property development advisory & tenancy disputes"
      ]
    },
    {
      id: "family-law",
      code: "04",
      title: "Family Law",
      shortDesc: "Professional, discreet representation for sensitive family and matrimonial matters.",
      fullDesc: "Compassionate and confidential legal support for family assets, matrimonial proceedings, child custody, and estate succession planning.",
      items: [
        "Matrimonial proceedings & divorce settlements",
        "Child custody & maintenance agreements",
        "Wills drafting, trusts & estate succession",
        "Probate administration & asset distribution"
      ]
    },
    {
      id: "employment-law",
      code: "05",
      title: "Employment Law",
      shortDesc: "Legal support for employers and employees navigating workplace disputes and obligations.",
      fullDesc: "Navigating Nigerian labour laws, employment contracts, workplace dispute resolution, and regulatory compliance for organizations.",
      items: [
        "Employment contract drafting & executive agreements",
        "Workplace policy & statutory labor compliance audits",
        "Unfair dismissal & Industrial Court defense",
        "Expatriate quota & CERPAC immigration advisory"
      ]
    },
    {
      id: "criminal-defense",
      code: "06",
      title: "Criminal Defense",
      shortDesc: "Dedicated representation for individuals facing regulatory or criminal allegations.",
      fullDesc: "Vigorous protection of constitutional rights and strategic defense for individuals and corporate officers facing legal allegations.",
      items: [
        "Bail applications & representation during investigations",
        "Defense in regulatory enforcement actions",
        "White-collar financial crime advisory",
        "Appellate defense before higher courts"
      ]
    }
  ],

  processSteps: [
    {
      number: "01",
      title: "Initial Consultation",
      description: "Tell us about your legal matter and your objectives so we can understand your specific circumstances."
    },
    {
      number: "02",
      title: "Case Assessment",
      description: "We review your legal position, statutory frameworks, and options to identify the best strategic path forward."
    },
    {
      number: "03",
      title: "Legal Strategy",
      description: "We develop an approach tailored to your specific needs, outlining clear action steps, timelines, and fees."
    },
    {
      number: "04",
      title: "Representation",
      description: "We advocate for your interests throughout negotiations, regulatory proceedings, or court litigation."
    }
  ],

  faqs: [
    {
      question: "What areas of law does your firm handle?",
      answer: "Sterling Chambers provides comprehensive legal counsel across Corporate & Commercial Law, Litigation & Dispute Resolution, Real Estate & Property Law, Family & Estate Law, Employment Law, and Criminal Defense."
    },
    {
      question: "How do I schedule a consultation?",
      answer: "You can schedule a consultation by filling out our online contact form, calling our office directly at +234 801 234 5678, or messaging us via WhatsApp. Our client desk will confirm a suitable time."
    },
    {
      question: "What should I bring to my first consultation?",
      answer: "Please bring any relevant documents pertaining to your legal matter, such as contracts, notices, court filings, correspondence, property deeds, or corporate records. A brief written summary of events is also helpful."
    },
    {
      question: "Do you offer virtual consultations?",
      answer: "Yes. We offer both in-person meetings at our office and secure virtual consultations via Zoom, Google Meet, or phone call for clients located across Nigeria or abroad."
    },
    {
      question: "How long does an initial consultation take?",
      answer: "An initial consultation typically lasts between 30 to 60 minutes, allowing our legal team adequate time to review your case details and outline available strategies."
    },
    {
      question: "Where is your office located?",
      answer: "Our main office is located at 12 Adeola Odeku Street, Victoria Island, Lagos, Nigeria. Consultations can be arranged by appointment."
    }
  ],

  insights: [
    {
      id: "signing-business-contract",
      title: "5 Things to Know Before Signing a Business Contract",
      category: "Corporate Law",
      date: "August 18, 2026",
      readTime: "4 min read",
      excerpt: "Key contractual clauses, indemnities, and termination triggers every business owner and corporate executive must verify before executing agreements.",
      content: `Before signing any commercial agreement, it is essential to conduct a careful review to ensure your business interests are fully protected. 

1. **Scope of Deliverables & Obligations:** Ensure that performance standards, milestones, and deliverables are defined with absolute specificity to avoid ambiguity.
2. **Termination & Default Clauses:** Understand under what conditions either party can terminate the agreement, notice periods required, and cure periods for minor breaches.
3. **Indemnification & Limitation of Liability:** Verify how risks are allocated. Uncapped liability or broad indemnity obligations can expose your firm to severe financial liabilities.
4. **Governing Law & Dispute Resolution:** Always specify the governing law and preferred dispute resolution mechanism (e.g., binding arbitration vs court litigation).
5. **Intellectual Property Rights:** Confirm who owns work product, trade secrets, and any pre-existing IP introduced during the contract term.`
    },
    {
      id: "after-receiving-legal-notice",
      title: "What Should You Do After Receiving a Legal Notice?",
      category: "Litigation",
      date: "August 10, 2026",
      readTime: "5 min read",
      excerpt: "Crucial steps to take immediately when served with a demand letter, statutory notice, or court process to preserve your legal remedies.",
      content: `Receiving a formal demand letter or legal notice can be overwhelming, but taking prompt, structured action is critical to protecting your legal rights.

1. **Note the Service Date Immediately:** Statutory response periods begin counting from the exact day you receive the notice.
2. **Do Not Ignore the Notice:** Ignoring a legal notice can lead to default proceedings, statutory penalties, or compromised legal defenses.
3. **Preserve All Relevant Records:** Gather contracts, emails, financial receipts, and message logs related to the subject matter.
4. **Refrain from Making Unadvised Written Statements:** Avoid sending emotional or unvetted responses directly to the opposing party without legal counsel.
5. **Consult Experienced Legal Counsel:** Have an attorney review the claims, evaluate statutory validity, and draft an authoritative response.`
    },
    {
      id: "when-to-speak-with-lawyer",
      title: "When Should You Speak With a Lawyer?",
      category: "Legal Counsel",
      date: "July 28, 2026",
      readTime: "4 min read",
      excerpt: "Proactive legal advice saves significant time and resources compared to reactive dispute management. Here is when to seek legal guidance.",
      content: `Many individuals and business owners only consult a lawyer after a crisis occurs. However, engaging legal counsel early often prevents costly disputes entirely.

Key milestones to consult an attorney:
- **Structuring New Businesses or Joint Ventures:** To draft solid partnership agreements, shareholder terms, and CAC filings.
- **High-Value Property & Land Deals:** To perform due diligence, verify title authenticity, and perfect land documents.
- **Navigating Regulatory Audits:** When dealing with tax assessments, CBN regulations, or industry compliance audits.
- **Family Estate & Succession Planning:** To ensure your assets are protected and smoothly passed down to beneficiaries without probate conflict.`
    }
  ]
};

/**
 * Returns FIRM_CONFIG hydrated dynamically with ?biz=&city=&phone=&email= when a client opens their custom link.
 */
export function useFirmConfig() {
  const client = useDemoClient();
  if (!client.isPersonalized) {
    return { ...FIRM_CONFIG, isPersonalized: false };
  }

  const cityAddress = client.city ? `${client.city}, Nigeria` : FIRM_CONFIG.address;
  const waNumber = client.waDigits || "2348087098270";

  return {
    ...FIRM_CONFIG,
    isPersonalized: true,
    name: client.businessName,
    phone: client.displayPhone,
    phoneRaw: client.waDigits ? `+${client.waDigits}` : FIRM_CONFIG.phoneRaw,
    whatsapp: waNumber,
    whatsappMessage: `Hello ${client.businessName}, I would like to schedule a legal consultation.`,
    email: client.displayEmail,
    address: cityAddress,
    cityLabel: client.city || "Lagos",
  };
}
