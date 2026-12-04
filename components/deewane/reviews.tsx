import { site } from "@/lib/site";

// Fan mail: real Google reviews, quoted as written.
export function DeewaneReviews() {
  const r = site.reviews;
  if (!r?.items.length) return null;
  return (
    <section id="reviews" className="relative scroll-mt-24 overflow-hidden bg-[#1f0910]">
      <div aria-hidden="true" className="dw-rays dw-rays-soft" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="max-w-2xl">
          <p data-reveal className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
            Reviews
          </p>
          <h2 data-split className="mt-4 text-[clamp(2.3rem,5vw,4.3rem)] leading-[1] tracking-[-0.015em]">
            {r.title}
          </h2>
        </div>
        <ul data-stagger className="mt-14 columns-1 gap-6 md:columns-2 lg:columns-3">
          {r.items.map((it) => (
            <li key={it.quote} className="mb-6 break-inside-avoid">
              <figure className="lift rounded-[1.1rem] border border-line bg-bg/80 p-7 backdrop-blur-sm">
                <span aria-hidden="true" className="block text-6xl leading-[0.6] text-accent" style={{ fontFamily: "var(--f-display)" }}>
                  “
                </span>
                <blockquote className="mt-4 text-[1.22rem] leading-8 text-ink" style={{ fontFamily: "var(--f-display)" }}>
                  {it.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center justify-between text-[0.7rem] uppercase tracking-[0.24em] text-muted">
                  <span className="text-accent">{it.author}</span>
                  <span>{it.source}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
