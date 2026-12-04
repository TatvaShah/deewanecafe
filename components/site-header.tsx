import Image from "next/image";
import Link from "next/link";
import { Roll } from "@/components/roll";
import { site } from "@/lib/site";
import { UBER_URL } from "@/components/deewane/data";

export function navLinks() {
  return [
    { href: "#signatures", label: "Favourites" },
    { href: "#menu", label: "Menu" },
    { href: "#about", label: "The room" },
    { href: "#chai", label: "Chai" },
    { href: "#reviews", label: "Reviews" },
    { href: "#visit", label: "Visit" },
  ];
}

export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-40 border-b border-transparent bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${site.name}, home`}>
          <Image src={site.logo!} alt="" width={48} height={48} className="h-11 w-11 rounded-full object-cover ring-1 ring-accent/40" priority />
          <span className="leading-none">
            <span className="wordmark block text-[1.6rem] tracking-[0.06em] text-ink">DEEWANE</span>
            <span className="mt-1 block text-[0.56rem] uppercase tracking-[0.34em] text-accent">Cafe & Restaurant</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm lg:flex">
          {navLinks().map((l) => (
            <a key={l.href} href={l.href} className="uline text-muted transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <a href={UBER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary shrink-0 whitespace-nowrap !px-4 !py-2 text-sm" data-magnetic="0.14">
          <Roll>Order online</Roll>
        </a>
      </div>
    </header>
  );
}
