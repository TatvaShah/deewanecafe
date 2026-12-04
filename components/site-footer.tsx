import Image from "next/image";
import { navLinks } from "@/components/site-header";
import { CLAUDAURA_URL, igHandle, igUrl, site, usedStockCredits } from "@/lib/site";
import { UBER_URL } from "@/components/deewane/data";

export function SiteFooter() {
  const c = site.contact;
  const credits = usedStockCredits();
  return (
    <footer className="relative overflow-hidden bg-[#1a070d] pb-24 md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
        <div>
          <div className="w-56 overflow-hidden rounded-[1rem]">
            <Image src="/images/emblem.jpg" alt="Deewane Cafe and Restaurant logo" width={1160} height={1100} sizes="14rem" className="h-auto w-full" />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-6 text-muted">Bringing the 90s Bollywood magic back. Street food, coffee, shakes and all things desi.</p>
          <p className="dw-deva mt-3 text-lg text-accent">पिक्चर तो अभी बाकी है</p>
        </div>
        <div>
          <p className="text-[0.66rem] uppercase tracking-[0.28em] text-accent">On the reel</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {navLinks().map((l) => (
              <li key={l.href}>
                <a href={l.href} className="uline text-text hover:text-ink">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[0.66rem] uppercase tracking-[0.28em] text-accent">Find us</p>
          <ul className="mt-4 grid gap-2.5 text-sm text-text">
            {c?.address ? <li>{c.address}</li> : null}
            {c?.hours?.map((h) => (
              <li key={h.days}>
                {h.days}, {h.time}
              </li>
            ))}
            {c?.phone ? (
              <li>
                <a href={`tel:${c.phone.replace(/[^+\d]/g, "")}`} className="uline hover:text-ink">
                  {c.phone}
                </a>
              </li>
            ) : null}
            <li>
              <a href={igUrl} target="_blank" rel="noopener noreferrer" className="uline hover:text-ink">
                Instagram @{igHandle}
              </a>
            </li>
            <li>
              <a href={UBER_URL} target="_blank" rel="noopener noreferrer" className="uline hover:text-ink">
                Order on Uber Eats
              </a>
            </li>
          </ul>
        </div>
      </div>
      {credits.length ? (
        <div className="mx-auto max-w-7xl px-5 pb-6 text-[11px] leading-5 text-muted md:px-8">
          <p>Some photos are stock: {credits.map((p) => `${p.author} on ${p.source}`).join("; ")}.</p>
        </div>
      ) : null}
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p>
            © {new Date().getFullYear()} {site.name}
            {site.area ? `, ${site.area}` : ""}
          </p>
          <p>
            Website by{" "}
            <a href={CLAUDAURA_URL} className="font-medium text-ink underline decoration-line underline-offset-4">
              ClaudAura
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
