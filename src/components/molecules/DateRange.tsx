"use client";

import React from "react";

export default function DateRange() {
  const today = React.useMemo(() => {
    const d = new Date();
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const [start, setStart] = React.useState<string>("");
  const [end, setEnd] = React.useState<string>("");

  const endMin = React.useMemo(() => {
    // end date cannot be before today or before start date
    if (start && start > today) return start;
    return today;
  }, [start, today]);

  return (
    <div>
      <div className="mb-1 ml-50 text-[12px] text-white/70 flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M7 3v2M17 3v2M5 8h14M6 21h12a2 2 0 0 0 2-2V8H4v11a2 2 0 0 0 2 2z" stroke="#C2C2C2" strokeWidth="2" strokeLinecap="round"/></svg>
        <span>Availability</span>
      </div>
      <div className="grid grid-cols-[1fr_auto_1fr] gap-2 items-start ml-25 mb-4">
        <div>
          <div className="text-[11px] text-white/60 mb-1 ml-10">Start date</div>
          <input
            type="date"
            value={start}
            min={today}
            onChange={(e) => {
              const v = e.target.value;
              setStart(v);
              // If current end is before new start, bump it to new start
              if (end && end < v) setEnd(v);
            }}
            className="h-12 rounded-[10px_24px] bg-[#0B0A14]/70 border border-white/10 px-3 text-[14px] text-white/90 [color-scheme:dark]"
          />
        </div>
        <div className="grid place-items-center text-white/60 pt-9">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M8 5l8 7-8 7" stroke="#C2C2C2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div>
          <div className="text-[11px] text-white/60 mb-1 ml-12">End date</div>
          <input
            type="date"
            value={end}
            min={endMin}
            onChange={(e) => setEnd(e.target.value)}
            className="h-12 rounded-[10px_24px] bg-[#0B0A14]/70 border border-white/10 px-3 text-[14px] text-white/90 [color-scheme:dark]"
          />
        </div>
      </div>
    </div>
  );
}


