"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { home } from "@/content/home";
import { site, telHref } from "@/content/site";
import { getDoctor } from "@/content/doctors";

import { Ribbons } from "@/components/motion/Ribbons";
import { OpenBookingButton } from "@/components/booking/BookButtons";

const INTERVAL = 4500; // ms each headline stays on screen
const doctor = getDoctor("dr-alpesh-parekh")!;

export function HomeHero() {
  const slides = home.hero.slides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true); // assume reduced until we know (no autoplay flash)
  const hovering = useRef(false);
  const focused = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (reduced || paused) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, paused, reduced, slides.length]);

  const sync = () => setPaused(hovering.current || focused.current);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Welcome"
      className="hero-pull relative isolate overflow-hidden bg-gradient-to-br from-white to-film-100"
      onMouseEnter={() => ((hovering.current = true), sync())}
      onMouseLeave={() => ((hovering.current = false), sync())}
      onFocus={() => ((focused.current = true), sync())}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          focused.current = false;
          sync();
        }
      }}
    >
      <Ribbons className="absolute inset-0 -z-10 h-full w-full" />
      <div className="container-site grid min-h-[min(100svh,860px)] gap-6 pt-[calc(var(--header-offset)+2rem)] lg:grid-cols-[1.1fr_1fr]">
        <div className="self-center lg:pb-16">
          <p className="font-gujarati text-[22px] font-semibold leading-snug text-ward md:text-[26px]" lang="gu">
            કેમ છો, વડોદરા?
          </p>
          <h1 className="mt-3 grid">
            {slides.map((s, i) => (
              <span
                key={s.headline}
                aria-hidden={i !== index}
                className={`heading-display col-start-1 row-start-1 block max-w-[11ch] text-radiograph ${i === index ? "" : "pointer-events-none"}`}
              >
                {s.headline.split(" ").map((w, k) => (
                  <Fragment key={k}>
                  <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <span
                      className={`hero-word inline-block ${i === index ? "translate-y-0" : "translate-y-[115%]"}`}
                      style={{ transitionDelay: i === index ? `${200 + k * 70}ms` : "0ms" }}
                    >
                      {w}
                    </span>
                  </span>{" "}
                  </Fragment>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-5 max-w-md text-[19px] leading-relaxed md:text-[21px]">{home.hero.sub}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <OpenBookingButton className="btn-primary" />
            <a href={telHref} className="btn-outline bg-white/70">
              <Phone className="h-5 w-5" aria-hidden />
              Call <span className="tabular">{site.phone.display}</span>
            </a>
          </div>

          <div className="-ml-1 mt-6 flex items-center" role="group" aria-label="Choose headline">
            {slides.map((s, i) => (
              <button
                key={s.headline}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show “${s.headline}”`}
                aria-pressed={i === index}
                className="group grid h-10 min-w-10 place-items-center px-1"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-500 ${
                    i === index ? "w-10 bg-ward" : "w-2 bg-radiograph/25 group-hover:bg-radiograph/50"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Dr. Parekh, cut out so he stands in front of the ribbons */}
        <div className="relative h-[430px] self-end sm:h-[540px] lg:h-[min(76svh,690px)]">
          {slides.map((s, i) => (
            <Image
              key={s.image.src}
              src={s.image.src}
              alt={i === index ? s.image.alt : ""}
              aria-hidden={i !== index}
              fill
              priority={i === 0}
              sizes="(min-width: 1024px) 560px, 100vw"
              className={`hero-photo object-contain object-bottom ${i === index ? "opacity-100" : "translate-y-6 scale-[0.96] opacity-0"}`}
            />
          ))}
          <Link
            href={`/doctor/${doctor.slug}/`}
            className="group absolute bottom-6 right-0 z-10 flex items-center gap-4 rounded-[22px] bg-white p-3 pl-5 shadow-2xl shadow-radiograph/25 md:bottom-10"
          >
            <span className="leading-snug">
              <span className="heading-4 block text-radiograph">{doctor.name}</span>
              <span className="block text-[14px] text-slate">
                {doctor.title}, {doctor.qualification}
              </span>
            </span>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-marigold text-radiograph transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-5 w-5" aria-hidden />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
