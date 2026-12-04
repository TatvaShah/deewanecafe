import Image from "next/image";
import { HeaderMenu } from "@/components/header-menu";
import { LogoLink } from "@/components/logo-link";
import { navLinks } from "@/components/nav-links";
import { Roll } from "@/components/roll";
import { site } from "@/lib/site";
import { UBER_URL } from "@/components/deewane/data";

export { navLinks };

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-transparent bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-5 md:px-8">
        <LogoLink className="flex items-center gap-2 sm:gap-3" label={`${site.name}, home`}>
          <Image src={site.logo!} alt="" width={48} height={48} className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-accent/40" priority />
          <span className="leading-none max-[359px]:hidden">
            <span className="wordmark block whitespace-nowrap text-[1.2rem] tracking-[0.03em] text-ink min-[390px]:text-[1.48rem] min-[390px]:tracking-[0.045em] sm:text-[1.6rem] sm:tracking-[0.06em]">DEEWANE</span>
            <span className="mt-1 block whitespace-nowrap text-[0.56rem] uppercase tracking-[0.12em] text-accent min-[390px]:tracking-[0.18em] sm:tracking-[0.34em]">Cafe & Restaurant</span>
          </span>
        </LogoLink>
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm lg:flex">
          {navLinks().map((l) => (
            <a key={l.href} href={l.href} className="uline text-muted transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <HeaderMenu />
          <a href={UBER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary shrink-0 whitespace-nowrap !px-3 !py-2 text-sm sm:!px-4" data-magnetic="0.14">
            <Roll>Order online</Roll>
          </a>
        </div>
      </div>
    </header>
  );
}
