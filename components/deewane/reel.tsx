import Image from "next/image";
import { motionSettings } from "@/lib/site";
import { scenes } from "./data";
import { VegMark } from "./veg-mark";

// "Now showing": the signature dishes as frames on a strip of film.
// Pinned and scrubbed sideways on wide screens (motion root), swipeable on phones.
export function DeewaneReel() {
  return (
    <section id="signatures" data-pin={motionSettings().pin ? "" : undefined} className="relative scroll-mt-24 overflow-x-clip bg-bg">
      <div className="mx-auto flex max-w-7xl flex-col justify-center px-5 py-20 md:px-8 md:py-28 lg:min-h-[100svh] lg:py-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p data-reveal className="eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
              Now showing
            </p>
            <h2 data-split className="mt-4 text-[clamp(2.3rem,5vw,4.4rem)] leading-[1] tracking-[-0.015em]">
              The house favourites
            </h2>
            <p data-reveal className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
              Eight scenes from the Deewane menu, starring daily on Airport Road.
            </p>
          </div>
          <p className="hidden text-[0.7rem] uppercase tracking-[0.3em] text-muted lg:block" aria-hidden="true">
            Scroll to roll the film →
          </p>
        </div>

        <div className="dw-film -mx-5 mt-12 md:-mx-8">
          <ul data-track className="strip flex gap-5 overflow-x-auto px-5 py-9 md:gap-7 md:px-8">
            {scenes.map((s, i) => (
              <li key={s.title} className="shrink-0">
                <figure className="group w-[74vw] sm:w-[46vw] lg:w-[23vw] lg:max-w-[330px]">
                  <div className="mask-reveal relative aspect-[4/5] overflow-hidden rounded-[0.35rem] bg-soft">
                    <Image src={s.img.src} alt={s.img.alt} fill sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 74vw" className="object-cover" />
                    <span className="absolute left-3 top-3 rounded-full bg-[#1f0910]/75 px-2.5 py-1 text-[0.62rem] uppercase tracking-[0.24em] text-ink backdrop-blur">
                      Scene {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <figcaption className="pt-5">
                    <p className="dw-deva text-sm text-accent">{s.hindi}</p>
                    <h3 className="mt-1 flex items-center gap-2 text-[1.55rem] leading-tight">
                      {s.title}
                      {s.veg ? <VegMark /> : null}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{s.line}</p>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
