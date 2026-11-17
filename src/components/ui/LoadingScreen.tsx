import { getOrderedCouple } from "@/lib/couple";
import { weddingData } from "@/lib/weddingData";

const loadingStyles = `
@property --loading-percent {
  syntax: "<integer>";
  initial-value: 0;
  inherits: false;
}
@keyframes loading-fill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
@keyframes loading-count {
  to { --loading-percent: 100; }
}
@keyframes loading-out {
  to { opacity: 0; visibility: hidden; pointer-events: none; }
}
.loading-screen {
  animation: loading-out 0.5s ease-out 1.35s forwards;
}
.loading-bar {
  transform-origin: left;
  animation: loading-fill 1.2s ease-in-out forwards;
}
.loading-percent {
  animation: loading-count 1.2s ease-in-out forwards;
  counter-reset: loading var(--loading-percent);
}
.loading-percent::after {
  content: counter(loading) "%";
}
@media (prefers-reduced-motion: reduce) {
  .loading-bar, .loading-percent { animation-duration: 0.3s; }
  .loading-screen { animation-delay: 0.4s; }
}
`;

const variants = {
  default: {
    screen: "bg-background",
    names: "text-gold-gradient",
    track: "bg-gold/20",
    bar: "bg-gold-gradient",
    percent: "text-gold",
  },
  light: {
    screen: "bg-[#f5efe8]",
    names: "text-[#7a1a1a]",
    track: "bg-[#e7dccf]",
    bar: "bg-linear-to-r from-[#c9a24b] to-[#7a1a1a]",
    percent: "text-[#6b5a55]",
  },
};

export function LoadingScreen({ variant = "default" }: { variant?: keyof typeof variants }) {
  const [first, second] = getOrderedCouple(weddingData.couple);
  const tone = variants[variant];

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat"
      className={`loading-screen fixed inset-0 z-80 flex flex-col items-center justify-center px-6 text-center ${tone.screen}`}
    >
      <style>{loadingStyles}</style>
      <p className={`font-script text-4xl leading-tight ${tone.names}`}>
        {first.nickname} &amp; {second.nickname}
      </p>
      <div className={`mt-6 h-0.5 w-40 overflow-hidden rounded-full ${tone.track}`} aria-hidden="true">
        <span className={`loading-bar block h-full w-full rounded-full ${tone.bar}`} />
      </div>
      <p className={`loading-percent mt-3 text-xs tracking-[0.3em] tabular-nums ${tone.percent}`} aria-hidden="true" />
    </div>
  );
}
