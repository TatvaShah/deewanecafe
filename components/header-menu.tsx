"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import { CLOSE_MENU_EVENT } from "@/components/logo-link";
import { navLinks } from "@/components/nav-links";

function visibleFocusables(root: ParentNode) {
  return Array.from(root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")).filter((el) => el.getClientRects().length > 0);
}

export function HeaderMenu() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    const header = buttonRef.current?.closest(".site-header");
    if (!(header instanceof HTMLElement)) return;
    header.toggleAttribute("data-menu-open", open);
    return () => header.removeAttribute("data-menu-open");
  }, [open]);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener(CLOSE_MENU_EVENT, close);
    return () => window.removeEventListener(CLOSE_MENU_EVENT, close);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (mq.matches) setOpen(false);
    };
    mq.addEventListener("change", closeOnDesktop);
    return () => mq.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!open) return;
    const header = buttonRef.current?.closest(".site-header");
    if (!(header instanceof HTMLElement)) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = visibleFocusables(header);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && header.contains(event.target)) return;
      setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const onNavigate = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      setOpen(false);
      return;
    }
    const href = event.currentTarget.getAttribute("href") ?? "";
    const id = href.startsWith("#") ? href.slice(1) : "";
    const target = id ? document.getElementById(id) : null;
    setOpen(false);
    if (!target) {
      buttonRef.current?.focus();
      return;
    }
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", href);
    window.setTimeout(() => {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }, 50);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors lg:hidden ${
          open ? "border-accent bg-accent text-[#2a0d16]" : "border-accent/55 text-accent hover:bg-accent/15"
        }`}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      <div
        className={`dw-header-scrim absolute inset-x-0 top-full z-40 h-[100dvh] lg:!hidden ${open ? "block" : "hidden"}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
      <div id={panelId} className={`dw-header-menu absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y border-accent/30 lg:!hidden ${open ? "block" : "hidden"}`}>
        <nav aria-label="Main" className="mx-auto max-w-7xl px-4 py-4 sm:px-5 md:px-8">
          <p className="pb-3 text-[0.66rem] uppercase tracking-[0.28em] text-accent">On the reel</p>
          <ul className="border-b border-accent/30">
            {navLinks().map((link, index) => (
              <li key={link.href} className="border-t border-accent/30">
                <a href={link.href} className="group flex items-baseline justify-between gap-4 py-3.5 sm:py-4" onClick={onNavigate}>
                  <span className="font-display text-[1.7rem] leading-none text-ink transition-colors group-hover:text-accent group-focus-visible:text-accent sm:text-[2rem]">
                    {link.label}
                  </span>
                  <span aria-hidden="true" className="text-[0.68rem] tracking-[0.2em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none">
      <path d="M3 4.75h12M3 9h12M3 13.25h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none">
      <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
