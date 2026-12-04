"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

export const CLOSE_MENU_EVENT = "deewane:close-menu";

type LenisScroll = {
  scrollTo: (target: number, options?: { immediate?: boolean; force?: boolean }) => void;
};

declare global {
  interface Window {
    __deewaneLenis?: LenisScroll;
  }
}

// The logo always means "home, at the top". On the home page a plain Link to "/"
// does not clear a section hash or move Lenis, so the click scrolls there itself.
export function LogoLink({ className, label, children }: { className: string; label: string; children: ReactNode }) {
  const pathname = usePathname();

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    window.dispatchEvent(new Event(CLOSE_MENU_EVENT));
    if (pathname !== "/") return;

    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
    }
    const lenis = window.__deewaneLenis;
    if (lenis) {
      lenis.scrollTo(0, { immediate: reduce, force: true });
      return;
    }
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, window.scrollY);
    root.style.scrollBehavior = previous;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <Link href="/" className={className} aria-label={label} onClick={onClick}>
      {children}
    </Link>
  );
}
