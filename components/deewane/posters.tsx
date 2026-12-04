import Image from "next/image";
import { posters } from "./data";

// Coming attractions: Deewane announced itself like a film release. Their own campaign art.
export function DeewanePosters() {
  return (
    <section id="posters" className="relative scroll-mt-24 overflow-hidden bg-bg">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <p data-reveal className="eyebrow flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
            Coming attractions
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
          </p>
          <h2 data-split className="mt-4 text-[clamp(2.3rem,5vw,4.3rem)] leading-[1] tracking-[-0.015em]">
            Released like a blockbuster
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            Before the doors opened, Deewane announced itself the filmy way. A few frames from the campaign.
          </p>
        </div>
        <ul data-stagger="0.08" className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-7">
          {posters.map((p, i) => (
            <li key={p.src} className={i % 3 === 1 ? "md:translate-y-10" : ""}>
              <figure className={`dw-poster ${i % 2 ? "dw-tilt-r" : "dw-tilt-l"}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[0.4rem]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 30vw, 46vw" className="object-cover" />
                </div>
                <figcaption className="pt-3 text-center text-[0.68rem] uppercase tracking-[0.24em] text-muted">{p.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
