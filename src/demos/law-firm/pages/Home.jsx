import { useState } from "react";
import { Link } from "react-router-dom";
import HeroSlider from "../components/HeroSlider.jsx";
import TrustBar from "../components/TrustBar.jsx";
import PracticeAreasSection from "../components/PracticeAreasSection.jsx";
import WhyChooseUs from "../components/WhyChooseUs.jsx";
import OurPeopleSection from "../components/OurPeopleSection.jsx";
import ExperienceCredibility from "../components/ExperienceCredibility.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import Testimonials from "../components/Testimonials.jsx";
import ConsultationCTA from "../components/ConsultationCTA.jsx";
import FAQSection from "../components/FAQSection.jsx";
import InsightsSection from "../components/InsightsSection.jsx";
import PersonModal from "../components/PersonModal.jsx";
import { useFirmConfig } from "../config/firmConfig.js";
import slide7 from "../asset/slide7.jpg";

export default function Home() {
  const firm = useFirmConfig();
  const [selectedPerson, setSelectedPerson] = useState(null);

  return (
    <>
      {/* 1. Hero Section */}
      <HeroSlider />

      {/* 2. Trust Bar */}
      <TrustBar />

      {/* 3. Practice Areas */}
      <PracticeAreasSection />

      {/* 4. About the Firm Overview */}
      <section className="bg-[#F8F7F3] py-16 border-b border-[#D9D6CE]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-[0.85fr_1fr] gap-12 lg:gap-16 items-center">
          <div className="relative border border-[#D9D6CE] p-2 rounded-[3px] bg-white shadow-sm" aria-hidden="true">
            <img
              src={slide7}
              className="w-full h-full object-cover rounded-[2px]"
              alt={`${firm.name} office overview`}
            />
          </div>

          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
              Firm Overview
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F33] mt-3 tracking-tight">
              A Firm Built on Experience, Integrity and Trust
            </h2>
            <p className="font-sans text-[15.5px] leading-[1.75] text-[#52606D] mt-4">
              {firm.name} is a premier law firm supporting individuals, commercial enterprises, financial bodies, and organizations navigating complex statutory and regulatory frameworks in Nigeria.
            </p>
            <p className="font-sans text-[15.5px] leading-[1.75] text-[#52606D] mt-3">
              We combine deep legal experience with a pragmatic, client-focused approach, ensuring that your rights and commercial interests are protected at every stage.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-8">
              <Link
                to="/law-firm/about"
                className="inline-flex items-center justify-center px-7 py-3 font-sans font-semibold text-[14px] rounded-[3px] bg-[#0B1F33] text-white hover:bg-[#1F2933] transition-all duration-200"
              >
                Learn More About Our Firm
              </Link>
              <Link
                to="/law-firm/attorneys"
                className="inline-flex items-center justify-center px-7 py-3 font-sans font-semibold text-[14px] rounded-[3px] bg-transparent text-[#0B1F33] border border-[#D9D6CE] hover:border-[#0B1F33] transition-all duration-200"
              >
                Meet Our Attorneys
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us */}
      <WhyChooseUs />

      {/* 6. Meet Our Attorneys */}
      <OurPeopleSection onPersonClick={(person) => setSelectedPerson(person)} />

      {/* 7. Experience / Credibility */}
      <ExperienceCredibility />

      {/* 8. How We Help (4-Step Process) */}
      <HowItWorks />

      {/* 9. Testimonials */}
      <Testimonials />

      {/* 10. Strong Consultation CTA */}
      <ConsultationCTA />

      {/* 11. Frequently Asked Questions */}
      <FAQSection />

      {/* 12. Legal Insights */}
      <InsightsSection />

      {/* Attorney Modal View */}
      <PersonModal
        person={selectedPerson}
        onClose={() => setSelectedPerson(null)}
      />
    </>
  );
}
