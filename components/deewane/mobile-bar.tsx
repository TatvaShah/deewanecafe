import { site } from "@/lib/site";
import { MAPS_URL, UBER_URL } from "./data";

// Phones only: the three things people need, always one tap away.
export function DeewaneMobileBar() {
  const tel = site.contact!.phone!.replace(/[^+\d]/g, "");
  const cls = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-[0.7rem] uppercase tracking-[0.16em]";
  return (
    <nav aria-label="Quick actions" className="dw-mobile-bar fixed inset-x-3 bottom-3 z-40 flex overflow-hidden rounded-full border border-accent/30 bg-[#1f0910]/92 text-ink shadow-2xl backdrop-blur-md md:hidden">
      <a href={UBER_URL} target="_blank" rel="noopener noreferrer" className={`${cls} bg-accent font-semibold text-[#2a0d16]`}>
        Order
      </a>
      <a href={`tel:${tel}`} className={cls}>
        Call
      </a>
      <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={cls}>
        Directions
      </a>
    </nav>
  );
}
