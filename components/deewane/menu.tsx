import Image from "next/image";
import { Roll } from "@/components/roll";
import { site } from "@/lib/site";
import type { MenuGroup } from "@/lib/types";
import { UBER_URL } from "./data";
import { DwMenuTabs } from "./menu-tabs";
import { VegMark } from "./veg-mark";

function Panel({ g }: { g: MenuGroup }) {
  const pics = g.items.filter((it) => it.image).slice(0, 3);
  return (
    <div className={`grid gap-10 ${pics.length ? "lg:grid-cols-[0.78fr_1.22fr] lg:gap-16" : ""}`}>
      {pics.length ? (
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className={`grid gap-3 ${pics.length > 1 ? "grid-cols-2" : ""}`}>
            {pics.map((it, i) => (
              <figure key={it.name} className={`${i === 0 && pics.length > 1 ? "col-span-2" : ""}`}>
                <div className={`relative overflow-hidden rounded-[0.9rem] bg-[#e7d5b8] ${i === 0 ? "aspect-[5/4]" : "aspect-[4/5]"}`}>
                  <Image src={it.image!.src} alt={it.image!.alt} fill sizes={i === 0 ? "(min-width: 1024px) 34vw, 92vw" : "(min-width: 1024px) 17vw, 46vw"} className="object-cover" />
                </div>
                <figcaption className="pt-2 text-xs uppercase tracking-[0.2em] text-[#2a0d16]/60">{it.name}</figcaption>
              </figure>
            ))}
          </div>
          {g.note ? <p className="mt-6 border-l-2 border-[#b07f2c] pl-4 text-sm italic leading-6 text-[#2a0d16]/75">{g.note}</p> : null}
        </div>
      ) : null}
      <div>
        {!pics.length && g.note ? <p className="mb-6 border-l-2 border-[#b07f2c] pl-4 text-sm italic leading-6 text-[#2a0d16]/75">{g.note}</p> : null}
        <ul className="grid gap-x-12 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {g.items.map((it) => (
            <li key={it.name} className="dw-menu-row border-b border-dashed border-[#2a0d16]/18 py-5">
              <div className="flex items-start justify-between gap-4">
                <h3 className="flex items-center gap-2.5 text-[1.28rem] leading-snug !text-[#2a0d16]">
                  {it.veg ? <VegMark /> : it.dietary?.includes("nonveg") ? <VegMark non /> : null}
                  {it.name}
                </h3>
                {it.tag ? <span className="mt-1.5 shrink-0 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-[#9a6a1f]">{it.tag}</span> : null}
              </div>
              {it.description ? <p className="mt-1.5 text-[0.94rem] leading-6 text-[#2a0d16]/72">{it.description}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// The menu as a printed card: cream paper, maroon ink, the Indian veg and non veg marks.
export function DeewaneMenu() {
  const m = site.menu!;
  return (
    <section id="menu" className="dw-paper relative scroll-mt-16 text-[#2a0d16]">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 md:px-8 md:pb-32 md:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p data-reveal className="eyebrow flex items-center gap-3 !text-[#9a6a1f]">
              <span aria-hidden="true" className="h-px w-8 bg-[#9a6a1f]/60" />
              <span className="dw-deva text-base normal-case tracking-normal">मेन्यू</span> Menu
            </p>
            <h2 data-split className="mt-4 text-[clamp(2.4rem,5.4vw,4.6rem)] leading-[1] tracking-[-0.015em] !text-[#2a0d16]">
              {m.title}
            </h2>
            <p data-reveal className="mt-5 max-w-xl text-base leading-7 text-[#2a0d16]/75 sm:text-lg sm:leading-8">
              {m.intro}
            </p>
          </div>
          <div data-reveal className="grid gap-4">
            <div className="flex flex-wrap items-center gap-5 text-sm text-[#2a0d16]/75">
              <span className="inline-flex items-center gap-2">
                <VegMark /> Vegetarian
              </span>
              <span className="inline-flex items-center gap-2">
                <VegMark non /> Chicken, fish or egg
              </span>
            </div>
            <a href={UBER_URL} target="_blank" rel="noopener noreferrer" className="btn !bg-[#2a0d16] !text-[#f3e6cf]" data-magnetic="0.14">
              <Roll>Prices and ordering on Uber Eats</Roll>
            </a>
          </div>
        </div>
        <DwMenuTabs titles={m.groups.map((g) => g.title)} counts={m.groups.map((g) => g.items.length)} panels={m.groups.map((g) => <Panel key={g.title} g={g} />)} />
        {m.footnote ? <p className="mt-12 text-center text-xs uppercase tracking-[0.22em] text-[#2a0d16]/55">{m.footnote}</p> : null}
      </div>
    </section>
  );
}
