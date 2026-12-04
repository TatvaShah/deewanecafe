import { Roll } from "@/components/roll";
import { igHandle, igUrl, site } from "@/lib/site";
import { MAPS_URL, UBER_URL } from "./data";

// Visit: an admit one ticket with the facts, and a warm toned map.
export function DeewaneVisit() {
  const c = site.contact!;
  const tel = c.phone!.replace(/[^+\d]/g, "");
  return (
    <section id="visit" className="relative scroll-mt-24 bg-bg">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="max-w-3xl">
          <p data-reveal className="eyebrow flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-accent/60" />
            Visit
          </p>
          <h2 data-split className="mt-4 text-[clamp(2.3rem,5vw,4.3rem)] leading-[1] tracking-[-0.015em]">
            {site.order.title}
          </h2>
          <p data-reveal className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {site.order.intro}
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div data-reveal className="dw-admit relative overflow-hidden rounded-[1.2rem] bg-accent text-[#2a0d16]">
            <div className="flex items-center justify-between border-b border-dashed border-[#2a0d16]/35 px-7 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.3em]">
              <span>Admit one</span>
              <span className="dw-deva text-base normal-case tracking-normal">दीवाने</span>
            </div>
            <dl className="grid gap-7 px-7 py-8 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] opacity-70">Venue</dt>
                <dd className="mt-2 text-[1.6rem] leading-tight" style={{ fontFamily: "var(--f-display)" }}>
                  {c.address}
                </dd>
                <dd className="mt-1 text-sm opacity-80">{c.area}</dd>
              </div>
              <div>
                <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] opacity-70">Showtimes</dt>
                {c.hours!.map((h) => (
                  <dd key={h.days} className="mt-2 text-lg">
                    {h.days}
                    <br />
                    {h.time}
                  </dd>
                ))}
              </div>
              <div>
                <dt className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] opacity-70">Box office</dt>
                <dd className="mt-2 grid gap-1 text-lg">
                  <a href={`tel:${tel}`} className="uline w-fit">
                    {c.phone}
                  </a>
                  <a href={igUrl} target="_blank" rel="noopener noreferrer" className="uline w-fit text-base">
                    @{igHandle}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap gap-3 border-t border-dashed border-[#2a0d16]/35 px-7 py-6">
              <a href={UBER_URL} target="_blank" rel="noopener noreferrer" className="btn !bg-[#2a0d16] !text-[#f3e6cf]" data-magnetic="0.14">
                <Roll>Order on Uber Eats</Roll>
              </a>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn border border-[#2a0d16]/40 !bg-transparent">
                <Roll>Get directions</Roll>
              </a>
            </div>
          </div>
          <div data-reveal className="relative min-h-[22rem] overflow-hidden rounded-[1.2rem] border border-line">
            <iframe
              title="Map to Deewane Cafe and Restaurant"
              src={`https://www.google.com/maps?q=${encodeURIComponent(c.address!)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="dw-map absolute inset-0 h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
