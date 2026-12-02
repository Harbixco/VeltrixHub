const ITEMS = [
  "Licensed & Insured",
  "NBA Certified Practitioners",
  "Confidential Representation",
  "Strategic Legal Advisory",
  "Transparent Fee Structures",
  "Multi-Jurisdiction Practice",
  "Proven Track Record",
];

export default function MarqueeStrip() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div
      role="presentation"
      aria-hidden="true"
      className="overflow-hidden py-[14px] border-t border-b border-[#1F2933]"
      style={{ background: "#0B1F33" }}
    >
      <div
        className="flex items-center w-max"
        style={{ animation: "marquee-scroll 32s linear infinite" }}
        onMouseEnter={e => { e.currentTarget.style.animationPlayState = "paused"; }}
        onMouseLeave={e => { e.currentTarget.style.animationPlayState = "running"; }}
      >
        {track.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-[22px] font-mono text-[12px] tracking-[0.1em] uppercase text-[#F8F7F3]/90 font-medium px-[22px] whitespace-nowrap"
          >
            {item}
            <span className="text-[10px] text-[#B08D57]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
