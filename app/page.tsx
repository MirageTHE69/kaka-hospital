import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, MapPin, Siren } from "lucide-react";
import { home } from "@/content/home";
import { departments } from "@/content/departments";
import { doctors } from "@/content/doctors";
import { site, telHref } from "@/content/site";
import { getAllPosts } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";
import { deptColor } from "@/lib/deptColors";
import { HomeHero } from "@/components/home/HomeHero";
import { DepartmentRail } from "@/components/home/DepartmentRail";
import { CountUp, ExpandPhoto, Parallax, WordReveal } from "@/components/motion/Scroll";
import { LineArt } from "@/components/LineArt";
import { BookButton } from "@/components/booking/BookButtons";
import { Rich } from "@/components/Rich";
import { ArrowLink, DefaultCtaBand, LogoMarquee, PostCard, SectionHeading } from "@/components/ui";

export const metadata = pageMeta({
  title: "KK Hospital Vadodara | Orthopedic & Multispeciality Hospital",
  absoluteTitle: true,
  description:
    "KK Hospital Vadodara is a trusted orthopedic and multispeciality hospital offering joint replacement, fracture care, spine treatment, gynecology, internal medicine, diagnostics and emergency care.",
  path: "/",
});

const whyTones = ["bg-[#E4EEFF]", "bg-[#DDF6F1]", "bg-[#FFE6E3]", "bg-[#ECE6FF]"];
const whyIcons = ["text-ward", "text-[#0A7780]", "text-signal", "text-[#6440D8]"];

const Go = ({ className = "" }: { className?: string }) => (
  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-radiograph transition-transform duration-300 group-hover:rotate-45 ${className}`}>
    <ArrowUpRight className="h-5 w-5" aria-hidden />
  </span>
);

export default function HomePage() {
  const posts = getAllPosts().slice(0, 4);
  const [ortho, surgeon, emergency] = home.pathways;
  const years = home.excellence.stats[0];
  const rail = departments.map((d) => {
    const img = (d.slug === "orthopedics" ? d.image : null) ?? d.heroImage;
    return { slug: d.slug, name: d.name, summary: d.summary, image: { src: img.src, position: img.position } };
  });

  return (
    <>
      <HomeHero />

      {/* What most visitors came for */}
      <section aria-label="Quick information" className="bg-radiograph text-white">
        <ul className="on-dark container-site grid gap-x-8 gap-y-5 py-7 sm:grid-cols-3">
          <li>
            <a href={telHref} className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-signal">
                <Siren className="h-6 w-6" aria-hidden />
              </span>
              <span className="leading-snug">
                <span className="block text-[15px] text-film">24×7 Emergency</span>
                <span className="block whitespace-nowrap font-display text-[21px] font-bold">{site.phone.display}</span>
              </span>
            </a>
          </li>
          <li className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-marigold text-radiograph">
              <Clock className="h-6 w-6" aria-hidden />
            </span>
            <p className="tabular text-[16px] font-semibold leading-snug">
              <span className="block text-[15px] font-normal text-film">OPD hours</span>
              <span className="whitespace-nowrap">{site.hours.morning}</span>
              <br />
              <span className="whitespace-nowrap">{site.hours.evening}</span>
            </p>
          </li>
          <li>
            <a href={site.maps.directions} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ward">
                <MapPin className="h-6 w-6" aria-hidden />
              </span>
              <span className="text-[16px] font-semibold leading-snug">
                <span className="block text-[15px] font-normal text-film">Get directions</span>
                Zaver Nagar, Waghodia Road
              </span>
            </a>
          </li>
        </ul>
      </section>

      {/* About: statement lights up with the scroll, real hospital photos drift past each other */}
      <section className="pb-14 pt-20 md:pb-24 md:pt-32">
        <div className="container-site">
          <div>
            <p className="eyebrow">{home.about.label}</p>
            <WordReveal text={home.about.heading} className="font-display text-[32px] font-bold leading-[1.12] tracking-[-0.02em] md:text-[54px]" />
          </div>
          <div className="mt-12 grid items-start gap-8 md:mt-16 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <Image
              src={home.about.image.src}
              alt={home.about.image.alt}
              width={home.about.image.width}
              height={home.about.image.height}
              sizes="(min-width: 1024px) 660px, 100vw"
              className="aspect-[4/3] w-full rounded-lightbox object-cover"
            />
            <div>
              <Parallax by={36}>
                <Image
                  src="/images/hospital-reception.avif"
                  alt="Reception and help desk at KK Multispeciality Hospital"
                  width={2000}
                  height={1500}
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="aspect-[16/10] w-full rounded-lightbox object-cover lg:-ml-28 lg:w-[calc(100%+7rem)] lg:border-8 lg:border-white"
                />
              </Parallax>
              <p className="mt-8 text-[17px]">
                <Rich text={home.about.body} />
              </p>
              <ArrowLink href="/about-us/" className="mt-6">
                Read more about us
              </ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <DepartmentRail
        items={rail}
        heading={<SectionHeading label="Explore Medical Department" title="Complete Health Solutions – Because You Deserve the Best" />}
        link={<ArrowLink href="/our-services/">View all departments</ArrowLink>}
      />

      {/* Three ways in */}
      <section aria-label="How can we help" className="section">
        <div className="container-site grid gap-4 md:gap-5 lg:grid-cols-2">
          <div style={{ backgroundColor: deptColor("orthopedics") }} className="on-dark group relative isolate overflow-hidden rounded-lightbox p-7 text-white md:p-10 lg:col-span-2">
            <LineArt name="knee" className="absolute -bottom-24 -right-10 -z-10 h-[420px] w-[420px] text-white/80 transition-transform duration-1000 group-hover:-rotate-6 max-md:opacity-25" strokeWidth={2} />
            <h2 className="heading-1 max-w-[14ch] !text-white">{ortho.title}</h2>
            <p className="mt-4 max-w-xl">{ortho.text}</p>
            <Link href={ortho.link.href} className="mt-8 inline-flex items-center gap-3 text-[18px] font-semibold after:absolute after:inset-0">
              <Go /> {ortho.link.label}
            </Link>
          </div>
          <div className="on-dark group relative isolate overflow-hidden rounded-lightbox bg-[#6440D8] p-7 text-white md:p-10">
            <h2 className="heading-3 !text-white md:!text-[34px]">{surgeon.title}</h2>
            <p className="mt-3">{surgeon.text}</p>
            <Link href={surgeon.link.href} className="mt-7 inline-flex items-center gap-3 font-semibold after:absolute after:inset-0">
              <Go /> {surgeon.link.label}
            </Link>
          </div>
          <div className="on-dark group relative isolate overflow-hidden rounded-lightbox bg-signal p-7 pb-28 text-white md:p-10 md:pb-32">
            <h2 className="heading-3 !text-white md:!text-[34px]">{emergency.title}</h2>
            <p className="mt-3">{emergency.text}</p>
            <Link href={emergency.link.href} className="mt-7 inline-flex items-center gap-3 font-semibold after:absolute after:inset-0">
              <Go /> {emergency.link.label}
            </Link>
            <LineArt name="ecg" className="ecg-sweep absolute inset-x-0 bottom-3 -z-10 h-24 w-full text-white" strokeWidth={2.5} />
          </div>
        </div>
      </section>

      {/* Why choose us: colour mosaic */}
      <section className="pb-14 md:pb-24">
        <div className="container-site">
          <SectionHeading label={home.why.label} title={home.why.heading} />
          <div className="mt-10 grid gap-4 md:gap-5 lg:grid-cols-4 lg:grid-rows-[1fr_1fr_auto]">
            <div className="relative min-h-[320px] overflow-hidden rounded-lightbox lg:col-span-2 lg:row-span-2">
              <Image src="/images/india/family.jpg" alt="A smiling Indian family of four hugging" fill sizes="(min-width: 1024px) 570px, 100vw" className="object-cover" />
            </div>
            <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:col-span-2 lg:row-span-2">
              {home.why.items.map(({ icon: Icon, title, text }, i) => (
                <li key={title} className={`flex flex-col rounded-lightbox p-6 ${whyTones[i]}`}>
                  <Icon className={`h-9 w-9 ${whyIcons[i]}`} aria-hidden strokeWidth={1.75} />
                  <h3 className="mt-auto pt-8 text-[22px] leading-[1.1]">{title}</h3>
                  <p className="mt-2 text-[16px] leading-snug">{text}</p>
                </li>
              ))}
            </ul>
            <div className="rounded-lightbox bg-marigold p-7 text-radiograph md:p-10 lg:col-span-4 lg:grid lg:grid-cols-[auto_1fr] lg:items-center lg:gap-14">
              <p>
                <CountUp value={years.value!} className="tabular block font-display text-[110px] font-extrabold leading-[0.85] tracking-[-0.03em] md:text-[170px]" />
                <span className="mt-3 block text-[17px] font-semibold leading-snug">{years.label}</span>
              </p>
              <div className="mt-8 lg:mt-0">
                <h2 className="heading-2">{home.excellence.heading}</h2>
                <p className="mt-3 max-w-prose text-radiograph">{home.excellence.body}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="pb-20 md:pb-28">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading label="Meet Our Doctors" title="Leading Medical Professionals at Your Service" />
            <ArrowLink href="/meet-our-doctors/">All doctors</ArrowLink>
          </div>
          <div className="mt-10 grid gap-4 md:gap-5 lg:grid-cols-2">
            {doctors.map((d) => (
              <article
                key={d.slug}
                style={{ backgroundColor: deptColor(d.department.slug) }}
                className="on-dark relative isolate flex min-h-[540px] flex-col justify-end overflow-hidden rounded-lightbox text-white md:min-h-[640px]"
              >
                {d.photo ? (
                  <Image
                    src="/images/dr-alpesh-parekh-portrait-cutout.webp"
                    alt={`${d.name}, ${d.title}`}
                    width={834}
                    height={986}
                    sizes="(min-width: 1024px) 480px, 90vw"
                    className="absolute inset-x-0 bottom-0 -z-20 mx-auto h-[88%] w-auto max-w-none"
                  />
                ) : (
                  <LineArt name={d.art} className="absolute inset-x-0 top-6 -z-20 mx-auto h-[62%] w-auto text-white/70" />
                )}
                <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-3/5" style={{ background: `linear-gradient(to top, ${deptColor(d.department.slug)} 52%, transparent)` }} />
                <div className="p-7 md:p-9">
                  <h3 className="heading-2 !text-white">{d.name}</h3>
                  <p className="font-semibold">
                    {d.title}, {d.qualification}
                  </p>
                  <p className="mt-2 max-w-md text-[16px] leading-snug">{d.shortLine}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <BookButton department={d.bookingDepartment} className="btn-light btn-sm">
                      Book<span className="sr-only"> with {d.name}</span>
                    </BookButton>
                    <Link href={`/doctor/${d.slug}/`} className="btn-outline-light btn-sm">
                      View Profile<span className="sr-only">: {d.name}</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our city */}
      <ExpandPhoto src="/images/india/palace.jpg" alt="Laxmi Vilas Palace, Vadodara">
        <div className="container-site flex flex-wrap items-end justify-between gap-6 pb-24 md:pb-16">
          <div>
            <h2 className="heading-display !text-white">We Care for Vadodara</h2>
            <p className="mt-3 max-w-xl text-white">{home.hero.sub}</p>
          </div>
          <a href={site.maps.directions} target="_blank" rel="noopener noreferrer" className="btn-marigold">
            <MapPin className="h-5 w-5" aria-hidden /> Get directions
          </a>
        </div>
      </ExpandPhoto>

      {/* Blog */}
      <section className="section">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading label={home.blog.label} title={home.blog.heading} />
            <ArrowLink href="/blog/">All articles</ArrowLink>
          </div>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <LogoMarquee />
      <DefaultCtaBand question={home.finalCta} />
    </>
  );
}
