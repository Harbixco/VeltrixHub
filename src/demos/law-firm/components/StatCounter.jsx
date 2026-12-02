import { useEffect, useState, useRef } from "react";

function useCountUp(target, duration = 2200, startAnimating = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startAnimating) return;
    let startTimestamp = null;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - (1 - progress) * (1 - progress);
      setCount(Math.floor(easeProgress * target));
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [target, duration, startAnimating]);

  return count;
}

export function SingleStat({ value, suffix = "", label, isVisible }) {
  const targetNum = parseInt(value, 10);
  const count = useCountUp(targetNum, 2200, isVisible);

  return (
    <div className="flex flex-col items-center justify-center p-5 sm:p-6 rounded-[3px] transition-all duration-300 group"
      style={{
        background: "rgba(31, 41, 51, 0.85)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(217, 214, 206, 0.18)"
      }}>
      <div className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold transition-colors"
        style={{ color: "#B08D57" }}>
        {count}{suffix}
      </div>
      <div className="font-mono text-xs sm:text-sm uppercase tracking-widest mt-2 text-center"
        style={{ color: "rgba(248, 247, 243, 0.80)" }}>
        {label}
      </div>
    </div>
  );
}

export default function StatCounter() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const STATS = [
    { value: 16, suffix: "+", label: "Years of Practice" },
    { value: 450, suffix: "+", label: "Cases Handled" },
    { value: 98, suffix: "%", label: "Client Satisfaction" },
    { value: 6, suffix: "+", label: "Practice Areas" },
  ];

  return (
    <div ref={sectionRef} className="w-full grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8 sm:mt-12">
      {STATS.map((stat, i) => (
        <SingleStat key={i} value={stat.value} suffix={stat.suffix} label={stat.label} isVisible={isVisible} />
      ))}
    </div>
  );
}
