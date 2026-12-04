"use client";

import { useRef, useState, type ReactNode } from "react";

// One category at a time. Tabs scroll sideways on phones and stick under the header.
export function DwMenuTabs({ titles, counts, panels }: { titles: string[]; counts: number[]; panels: ReactNode[] }) {
  const [active, setActive] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const pick = (i: number) => {
    setActive(i);
    const el = top.current;
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  };
  return (
    <div ref={top} className="mt-12 scroll-mt-20">
      <div
        role="tablist"
        aria-label="Menu categories"
        className="menu-tabbar sticky top-0 z-30 -mx-5 flex gap-2 overflow-x-auto border-b border-[#2a0d16]/15 bg-[#f3e6cf]/95 px-5 py-3 backdrop-blur md:static md:mx-0 md:flex-wrap md:border-0 md:bg-transparent md:px-0"
      >
        {titles.map((t, i) => (
          <button
            key={t}
            type="button"
            role="tab"
            id={`dw-tab-${i}`}
            aria-controls={`dw-panel-${i}`}
            aria-selected={active === i}
            onClick={() => pick(i)}
            className={`dw-tab inline-flex shrink-0 snap-start items-center gap-2 px-4 py-2 text-sm font-medium transition ${
              active === i ? "bg-[#2a0d16] text-[#f3e6cf]" : "text-[#2a0d16] hover:bg-[#2a0d16]/8"
            }`}
          >
            {t}
            <span className={`text-[0.7rem] ${active === i ? "text-[#d9a94e]" : "text-[#2a0d16]/55"}`}>{counts[i]}</span>
          </button>
        ))}
      </div>
      {panels.map((p, i) => (
        <div key={titles[i]} role="tabpanel" id={`dw-panel-${i}`} aria-labelledby={`dw-tab-${i}`} hidden={active !== i} className="dw-panel pt-10">
          {p}
        </div>
      ))}
    </div>
  );
}
