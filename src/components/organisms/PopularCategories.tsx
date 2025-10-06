"use client";

import React from "react";
import BillboardCard from "@/components/molecules/BillboardCard";

type CategoryKey = "Unipole" | "Rooftop" | "Bus Shelter" | "Metro pillars" | "Digital Screen" | "Malls" | "More Categories";

const categories: CategoryKey[] = [
  "Unipole",
  "Rooftop",
  "Bus Shelter",
  "Metro pillars",
  "Digital Screen",
  "Malls",
  "More Categories",
];

const sampleCard = {
  imageSrc: "/BookAdZone-booking-mock-8.jpg",
  title: "Focus Media, 40*20 ft BillBoard",
  typeLabel: "Unipole",
  price: "₹45,000 /per month",
  rating: 4.5,
  location: "Medavakkam Flyover",
  badge: "High Demand",
};

export function PopularCategories() {
  const [active, setActive] = React.useState<CategoryKey>("Unipole");
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const intervalRef = React.useRef<NodeJS.Timeout | null>(null);

  // Disable auto-rotation of categories

  const cards = Array.from({ length: 9 }).map((_, i) => ({ ...sampleCard, typeLabel: active, title: `${sampleCard.title} #${i + 1}` }));
  const [focusIdx, setFocusIdx] = React.useState(0);

  // Center the focused card in view
  const centerFocusedCard = React.useCallback((index: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const child = container.querySelectorAll<HTMLElement>("[data-card-item]")[index];
    if (!child) return;
    const containerRect = container.getBoundingClientRect();
    const childRect = child.getBoundingClientRect();
    const offset = childRect.left - containerRect.left - (containerRect.width / 2 - childRect.width / 2);
    container.scrollBy({ left: offset, behavior: "smooth" });
  }, []);

  // helpers to start/stop autoplay so it works across all categories
  const startAutoplay = React.useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setFocusIdx((prev) => {
        const next = (prev + 1) % cards.length;
        queueMicrotask(() => centerFocusedCard(next));
        return next;
      });
    }, 1600);
  }, [cards.length, centerFocusedCard]);

  const stopAutoplay = React.useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // start on mount and whenever cards length changes
  React.useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [startAutoplay, stopAutoplay]);

  return (
    <section className="container-page pt-16">
      <h2 className="text-[43px] font-semibold text-center text-white">Popular Categories</h2>

      <div className="relative mt-8 mx-auto max-w-[1257px] rounded-[5px_20px_20px_20px] border border-[rgba(194,194,194,0.4)] bg-[#080411]/70 shadow-[0_0_9px_rgba(0,0,0,0.1)] p-0 pb-2">
        <nav className="relative w-full mx-auto max-w-[1215px] rounded-[5px_25px] bg-[#0B0A14]/40 px-3 py-2 after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#2563EB]/60">
          <ul className="flex items-center justify-between gap-2">
          {categories.map((c) => (
            <li key={c}>
              <button
                onClick={() => {
                // Pause, switch category, center first card, then resume autoplay
                stopAutoplay();
                setActive(c);
                setFocusIdx(0);
                setTimeout(() => {
                  centerFocusedCard(0);
                  startAutoplay();
                }, 0);
              }}
                className={
                  "group relative px-5 py-3 text-[12px] md:text-[14px] font-medium tracking-wide rounded-[14px_30px] transition-all duration-200 " +
                  (active === c
                    ? "bg-[#7F6AF7] text-white shadow-[0_12px_36px_rgba(127,106,247,0.55)]"
                    : "text-white/85 hover:text-white hover:bg-[#8F6AF7]/40 hover:shadow-[0_20px_18px_rgba(127,106,247,0.35)]")
                }
              >
                {c === "More Categories" ? (
                  <span className="inline-flex items-center gap-1">
                    {c}
                    <span aria-hidden>›</span>
                  </span>
                ) : (
                  c
                )}
              </button>
            </li>
          ))}
          </ul>
        </nav>

        <div
          className="mt-6 overflow-x-hidden overflow-y-visible pb-8"
          ref={scrollRef}
          onMouseEnter={stopAutoplay}
          onMouseLeave={startAutoplay}
        >
          <div className="grid grid-flow-col auto-cols-[minmax(270px,1fr)] gap-4 select-none">
            {cards.map((card, i) => (
              <div key={`${active}-${i}`} data-card-item>
                <BillboardCard
                  {...card}
                  className={
                    "transition-transform duration-[600ms] ease-in-out will-change-transform " +
                    (i === focusIdx ? "scale-[1.05] drop-shadow-[0_8px_14px_rgba(0,0,0,0.22)]" : "scale-[0.87] opacity-90")
                  }
                />
              </div>
            ))}
          </div>
        </div>

        {/* Controls removed (no animation/scroll) */}
      </div>
    </section>
  );
}

export default PopularCategories;


