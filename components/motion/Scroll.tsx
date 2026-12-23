"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";

/** Resolved after mount so server and first client render always match. */
function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

function Word({ children, p, range }: { children: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Text that lights up word by word as it is scrolled through. */
export function WordReveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = text.split(" ");
  return (
    <h2 ref={ref} className={className}>
      {reduced ? text : words.map((w, i) => (
        <Word key={i} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 2) / words.length)]}>
          {w}
        </Word>
      ))}
    </h2>
  );
}

/** Counts up to e.g. "25+" the first time it is seen. Server-renders the final value. */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const target = parseInt(value, 10);
  const [n, setN] = useState(target);
  useEffect(() => {
    if (!seen || reduced) return;
    const c = animate(0, target, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [seen, reduced, target]);
  return (
    <span ref={ref} className={className}>
      {n}
      {value.replace(/^\d+/, "")}
    </span>
  );
}

/** Moves its children gently against the scroll. */
export function Parallax({ children, by = 60, className = "" }: { children: React.ReactNode; by?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [by, -by]);
  return (
    <motion.div ref={ref} style={reduced ? undefined : { y }} className={className}>
      {children}
    </motion.div>
  );
}

/** A rounded photo that opens out to fill the whole screen while pinned. */
export function ExpandPhoto({ src, alt, children }: { src: string; alt: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start 70%", "end end"] });
  const clipPath = useTransform(p, [0, 0.7], ["inset(14% 22% 14% 22% round 48px)", "inset(0% 0% 0% 0% round 0px)"]);
  const scale = useTransform(p, [0, 0.8], [1.25, 1]);
  const opacity = useTransform(p, [0.5, 0.75], [0, 1]);
  const y = useTransform(p, [0.5, 0.75], [50, 0]);
  return (
    <section ref={ref} className={reduced ? "" : "h-[170vh]"}>
      <motion.div style={reduced ? undefined : { clipPath }} className="on-dark sticky top-0 isolate flex h-screen items-end overflow-hidden bg-radiograph">
        <motion.div style={reduced ? undefined : { scale }} className="absolute inset-0 -z-20">
          <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-radiograph via-radiograph/50 via-35% to-transparent to-70%" />
        <motion.div style={reduced ? undefined : { opacity, y }} className="w-full">
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}
