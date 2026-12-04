import { site } from "@/lib/site";

// Cinema marquee: a band of bulbs top and bottom, highlights scrolling slowly between them.
export function DeewaneMarquee() {
  const items = site.highlights ?? [];
  const row = (dup?: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={dup ? true : undefined} data-dup={dup ? "" : undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap">
          <span className="px-6 text-[clamp(1.3rem,2.4vw,2rem)] italic text-ink" style={{ fontFamily: "var(--f-display)" }}>
            {t}
          </span>
          <span aria-hidden="true" className="text-accent">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="What Deewane serves" className="dw-bulbs relative overflow-hidden bg-[#1f0910] py-7">
      <div className="marquee">
        {row()}
        {row(true)}
      </div>
    </section>
  );
}
