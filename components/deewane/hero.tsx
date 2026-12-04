import Image from "next/image";
import { Roll } from "@/components/roll";
import { site } from "@/lib/site";
import { UBER_URL } from "./data";

// Hero: a cinema proscenium. Sunburst rays from the Deewane logo turn slowly behind a framed close up.
export function DeewaneHero() {
  const h = site.hero;
  const words = h.headline.split(/\s+/);
  return (
    <section className="dw-hero relative isolate overflow-hidden">
      <div aria-hidden="true" className="dw-rays" />
      <div aria-hidden="true" className="dw-vignette" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 md:px-8 lg:min-h-[calc(100svh-76px)] lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 lg:pb-20 lg:pt-6">
        <div className="relative z-10">
          <p className="enter flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.32em] text-accent" style={{ ["--i" as string]: 0 }}>
            <span className="dw-deva text-[1.35rem] normal-case tracking-normal text-accent">दीवाने</span>
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
            {h.eyebrow}
          </p>
          <h1 aria-label={h.headline} className="mt-6 text-[clamp(2.75rem,6.1vw,5.9rem)] leading-[0.98] tracking-[-0.02em]">
            {words.map((w, i) => (
              <span key={i} aria-hidden="true" className="line-mask dw-title-mask align-top" style={{ display: "inline-block", ["--i" as string]: i }}>
                <span style={{ ["--i" as string]: i }} className={w === "Bollywood" ? "dw-gold-text italic" : w === "magic" ? "italic" : undefined}>
                  {w}&nbsp;
                </span>
              </span>
            ))}
          </h1>
          <p className="enter mt-7 max-w-xl text-[1.05rem] leading-8 text-text/90 sm:text-lg" style={{ ["--i" as string]: 3 }}>
            {h.subhead}
          </p>
          <div className="enter mt-9 flex flex-wrap gap-3" style={{ ["--i" as string]: 4 }}>
            <a href={UBER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary dw-btn-glow" data-magnetic="0.16">
              <Roll>Order on Uber Eats</Roll>
            </a>
            <a href="#menu" className="btn btn-ghost !bg-transparent" data-magnetic="0.12">
              <Roll>See the menu</Roll>
            </a>
          </div>
          <dl className="enter mt-12 grid max-w-lg grid-cols-2 gap-6 border-t border-line pt-6 text-sm" style={{ ["--i" as string]: 5 }}>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.26em] text-muted">Showtimes</dt>
              <dd className="mt-1.5 text-ink">Every day, 11 a.m. to 11 p.m.</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.26em] text-muted">The venue</dt>
              <dd className="mt-1.5 text-ink">7071 Airport Road, Mississauga</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <div className="dw-arch unveil relative aspect-[4/5] w-full">
            <div className="absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-[1.5rem]">
              <div data-parallax="5" className="absolute inset-[-6%_0]">
                <Image
                  src={h.images![0].src}
                  alt={h.images![0].alt}
                  fill
                  sizes="(min-width: 1024px) 44vw, (min-width: 640px) 34rem, 92vw"
                  preload
                  fetchPriority="high"
                  loading="eager"
                  className="object-cover"
                />
              </div>
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1c0810]/70 via-transparent to-transparent" />
            </div>
            <p className="absolute bottom-6 left-7 max-w-[55%] text-[0.66rem] uppercase leading-5 tracking-[0.28em] text-ink/90">
              <span className="block text-accent">Now showing</span>
              Purani Dilli Seekh Kebab
            </p>
          </div>

          {/* Rotating ticket seal */}
          <div aria-hidden="true" className="dw-seal absolute -left-4 top-[8%] h-28 w-28 sm:-left-10 sm:h-36 sm:w-36">
            <svg viewBox="0 0 200 200" className="dw-spin h-full w-full">
              <defs>
                <path id="dw-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
              </defs>
              <circle cx="100" cy="100" r="98" fill="#d9a94e" />
              <circle cx="100" cy="100" r="88" fill="none" stroke="#2a0d16" strokeWidth="1" strokeDasharray="2 5" />
              <text fill="#2a0d16" fontSize="14.5" letterSpacing="2.4" style={{ fontFamily: "var(--f-body)", fontWeight: 600, textTransform: "uppercase" }}>
                <textPath href="#dw-circle">Picture toh abhi baaki hai · Mississauga ·</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 grid place-items-center text-[2.1rem] text-[#2a0d16] sm:text-[2.6rem]" style={{ fontFamily: "var(--f-display)" }}>
              ✦
            </span>
          </div>

          {/* Second frame: chai */}
          <figure className="enter absolute -bottom-8 -right-2 w-[38%] max-w-[13rem] rotate-[4deg] sm:-right-8" style={{ ["--i" as string]: 6 }}>
            <div data-parallax="10" className="dw-polaroid">
              <div className="relative aspect-square overflow-hidden">
                <Image src="/images/chai-cup.jpg" alt="Masala chai in an orange Deewane cup" fill sizes="13rem" className="object-cover" />
              </div>
              <figcaption className="dw-deva pt-2 text-center text-[0.95rem] text-[#2a0d16]">एक कप चाय</figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
