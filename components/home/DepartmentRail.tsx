"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { deptColor } from "@/lib/deptColors";

export type RailItem = { slug: string; name: string; summary: string | null; image: { src: string; position?: string } };

/** Desktop: vertical scroll drives the cards sideways while the section is pinned. Touch / reduced motion: a normal swipe row. */
export function DepartmentRail({ items, heading, link }: { items: RailItem[]; heading: React.ReactNode; link: React.ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [travel, setTravel] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
    const measure = () => setTravel(mq.matches && list.current ? Math.max(0, list.current.scrollWidth - document.documentElement.clientWidth) : 0);
    measure();
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
    };
  }, []);

  const pinned = travel > 0;
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 34, restDelta: 0.0005 });
  const x = useTransform(smooth, (v) => -v * travel);

  // Keyboard users: bring the focused card into view by scrolling the page.
  const onFocus = (e: React.FocusEvent<HTMLLIElement>) => {
    if (!pinned || !section.current || !e.target.matches(":focus-visible")) return;
    const left = Math.min(travel, Math.max(0, e.currentTarget.offsetLeft - 120));
    window.scrollTo({ top: section.current.getBoundingClientRect().top + window.scrollY + left });
  };

  return (
    <section ref={section} style={pinned ? { height: `calc(100vh + ${travel}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-clip pt-6" : "py-14 md:py-24"}>
        <div className="container-site flex flex-wrap items-end justify-between gap-4">
          {heading}
          {link}
        </div>
        <motion.ul
          ref={list}
          style={{ x: pinned ? x : 0 }}
          className={`no-scrollbar mt-8 flex gap-4 px-4 md:gap-5 md:px-6 min-[1200px]:px-[calc((100vw-1152px)/2)] ${pinned ? "w-max" : "snap-x snap-mandatory scroll-px-4 overflow-x-auto pb-2"}`}
        >
          {items.map((d) => (
            <li key={d.slug} onFocus={onFocus} className="w-[78vw] max-w-[380px] shrink-0 snap-start">
              <Link
                href={`/services/${d.slug}/`}
                style={{ backgroundColor: deptColor(d.slug) }}
                className="on-dark group flex h-[470px] flex-col overflow-hidden rounded-[32px] p-3 text-white lg:h-[min(60vh,540px)]"
              >
                <span className="relative block min-h-0 flex-1 overflow-hidden rounded-[22px]">
                  <Image
                    src={d.image.src}
                    alt=""
                    fill
                    sizes="380px"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    style={{ objectPosition: d.image.position ?? "center" }}
                  />
                </span>
                <span className="flex items-end justify-between gap-3 px-3 pb-3 pt-5">
                  <span>
                    <span className="block font-display text-[28px] font-bold leading-[1.05]">{d.name}</span>
                    {d.summary && <span className="mt-2 block text-[15px] leading-snug text-white/90">{d.summary}</span>}
                  </span>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-radiograph transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
