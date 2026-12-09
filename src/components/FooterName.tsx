import { useRef, type MouseEvent } from "react";

const NAME = "LAZGHIFF";

// Shared size/shape so the outline and the glow layers line up exactly
const textClass = "whitespace-nowrap py-6 text-center font-display font-bold leading-none tracking-tighter text-[clamp(3rem,15vw,13rem)]";

export function FooterName() {
  const ref = useRef<HTMLDivElement>(null);

  // Save the mouse position as CSS variables for the glow mask
  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const mask = "radial-gradient(260px circle at var(--mx, -999px) var(--my, -999px), black, transparent)";

  return (
    <div ref={ref} onMouseMove={handleMove} className="relative mt-12 select-none overflow-hidden">
      {/* Layer 1: faint outline, always visible */}
      <div className={`${textClass} text-transparent`} style={{ WebkitTextStroke: "1px rgba(255,255,255,0.12)" }}>
        {NAME}
      </div>

      {/* Layer 2: gradient fill, only visible around the mouse */}
      <div aria-hidden className={`${textClass} text-gradient pointer-events-none absolute inset-0`} style={{ WebkitMaskImage: mask, maskImage: mask }}>
        {NAME}
      </div>
    </div>
  );
}
