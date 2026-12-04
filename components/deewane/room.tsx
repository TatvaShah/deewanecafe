import Image from "next/image";
import { site } from "@/lib/site";

// The room: the 90s Bollywood dining room, told with a real photo and plain facts.
export function DeewaneRoom() {
  const a = site.about!;
  const facts = [
    { k: "Opened", v: "October 2026, Mississauga" },
    { k: "The look", v: "90s Bollywood posters and a filmy playlist" },
    { k: "The kitchen", v: "Delhi street food, curries, chai and shakes" },
    { k: "Service", v: "Dine in, with pickup and delivery on Uber Eats" },
  ];
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden bg-bg">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <div data-reveal="clip" className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] lg:aspect-[3/4]">
            <div data-parallax="7" className="absolute inset-[-8%_0]">
              <Image src={a.image!.src} alt={a.image!.alt} fill sizes="(min-width: 1024px) 44vw, 92vw" className="object-cover object-[50%_30%]" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute -bottom-6 -right-3 hidden w-40 overflow-hidden rounded-full border border-accent/40 shadow-2xl sm:block md:w-48">
            <Image src="/images/emblem.jpg" alt="" width={480} height={455} sizes="12rem" className="h-auto w-full" />
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p data-reveal className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
            The room
          </p>
          <h2 data-split className="mt-4 text-[clamp(2.3rem,5vw,4.2rem)] leading-[1] tracking-[-0.015em]">
            {a.title}
          </h2>
          <div data-stagger className="mt-7 grid gap-5 text-[1.05rem] leading-8 text-text/90">
            {a.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl data-stagger className="mt-10 grid gap-px overflow-hidden rounded-[1rem] border border-line bg-line sm:grid-cols-2">
            {facts.map((f) => (
              <div key={f.k} className="bg-bg p-5">
                <dt className="text-[0.66rem] uppercase tracking-[0.28em] text-accent">{f.k}</dt>
                <dd className="mt-2 text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
