"use client";

import React from "react";

const CATEGORIES = [
  "Unipole",
  "Rooftop",
  "Bus Shelter",
  "Metro Pillars",
  "Digital Screen",
  "Malls",
  "More Categories",
] as const;

export default function CategorySelect() {
  const [selected, setSelected] = React.useState<(typeof CATEGORIES)[number]>("Unipole");

  return (
    <div className="relative top-1">
      <div className="mb-0 ml-20 text-[12px] text-white/70">Category</div>
      <div className="relative">
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value as (typeof CATEGORIES)[number])}
          className="h-12 w-full rounded-[10px_24px] bg-[#0B0A14]/70 border border-white/10 pl-10 pr-8 text-[14px] text-white outline-none appearance-none"
        >
          {CATEGORIES.map((item) => (
            <option key={item} value={item} className="bg-black text-white">
              {item}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-white/80">▾</span>
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 opacity-90">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M3 5h18M6 12h12M10 19h4" stroke="#C2C2C2" strokeWidth="2" strokeLinecap="round"/></svg>
        </span>
      </div>
    </div>
  );
}


