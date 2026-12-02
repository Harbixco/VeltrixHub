import { FIRM_CONFIG } from "../config/firmConfig";

export default function HowItWorks() {
  return (
    <section className="py-16 bg-[#0B1F33] text-white border-t border-b border-[#1F2933]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B08D57]">
            Client Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight mt-3 mb-3">
            How We Help
          </h2>
          <p className="text-base sm:text-lg font-sans text-[#F8F7F3]/75">
            A clear four-step process from initial contact to resolute legal representation.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FIRM_CONFIG.processSteps.map((step) => (
            <div
              key={step.number}
              className="bg-[#1F2933] border border-[#D9D6CE]/15 rounded-[3px] p-7 flex flex-col justify-between transition-all duration-300 hover:border-[#B08D57]"
            >
              <div>
                <span className="font-mono text-3xl font-bold text-[#B08D57] mb-4 block">
                  {step.number}
                </span>
                <h3 className="text-xl font-serif font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed font-sans text-[#F8F7F3]/75">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
