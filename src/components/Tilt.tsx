import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Props {
  children: ReactNode;
  max?: number; // maximum tilt in degrees
  className?: string;
}

export function Tilt({ children, max = 8, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse position inside the card, from -0.5 to 0.5
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 200, damping: 20 });
  const smoothY = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [max, -max]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-max, max]);

  const handleMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} onMouseMove={handleMove} onMouseLeave={reset} style={{ rotateX, rotateY, transformPerspective: 1000 }} className={className}>
      {children}
    </motion.div>
  );
}
