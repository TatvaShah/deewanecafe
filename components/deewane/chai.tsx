import Image from "next/image";
import { chais, coffees } from "./data";

// Chai pe charcha: the drinks side of Deewane, set like an interval card.
export function DeewaneChai() {
  return (
    <section id="chai" className="relative scroll-mt-24 overflow-hidden bg-[#1f0910]">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-20">
        <div>
          <p data-reveal className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
            Interval
          </p>
          <h2 data-split className="mt-4 text-[clamp(2.4rem,5.2vw,4.5rem)] leading-[1] tracking-[-0.015em]">
            Chai pe charcha
          </h2>
          <p data-reveal className="dw-deva mt-3 text-2xl text-accent">चाय पे चर्चा</p>
          <p data-reveal className="mt-6 max-w-lg text-[1.05rem] leading-8 text-text/90">
            The kind of place where chai turns into charcha, and charcha turns into plans. Three chais brewed strong, cold coffee the Delhi way, and a rasmalai latte named after a Bollywood hit.
          </p>
          <ol data-stagger className="mt-10 grid gap-3">
            {chais.map((c, i) => (
              <li key={c.name} className="dw-ticket flex items-center gap-5 px-5 py-4">
                <span className="text-3xl italic text-accent" style={{ fontFamily: "var(--f-display)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block text-lg text-ink" style={{ fontFamily: "var(--f-display)" }}>
                    {c.name}
                  </span>
                  <span className="block text-sm text-muted">{c.note}</span>
                </span>
              </li>
            ))}
          </ol>
          <p data-reveal className="mt-8 text-sm leading-7 text-muted">
            Also pouring: {coffees.join(", ")}.
          </p>
        </div>
        <div className="relative">
          <div className="grid grid-cols-[1.15fr_0.85fr] gap-4">
            <div data-reveal="clip" className="relative row-span-2 aspect-[3/5] overflow-hidden rounded-[1.25rem]">
              <div data-parallax="6" className="absolute inset-[-8%_0]">
                <Image src="/images/chai-counter.jpg" alt="Chai simmering on the stove behind the counter, with stacks of Deewane cups" fill sizes="(min-width: 1024px) 26vw, 54vw" className="object-cover" />
              </div>
            </div>
            <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
              <Image src="/images/m-gud-aali-trucker-chai.jpg" alt="Gud aali trucker chai in a Deewane cup" fill sizes="(min-width: 1024px) 19vw, 40vw" className="object-cover" />
            </div>
            <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem]">
              <Image src="/images/m-chammak-challo-rasmalai-latte.jpg" alt="Chammak Challo rasmalai latte topped with cream and nuts" fill sizes="(min-width: 1024px) 19vw, 40vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
