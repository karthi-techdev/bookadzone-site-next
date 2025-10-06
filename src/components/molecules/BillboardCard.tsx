import React from "react";
import clsx from "clsx";

export type BillboardCardProps = {
  imageSrc: string;
  title: string;
  typeLabel: string;
  price: string;
  rating: number; // 0-5 with halves allowed .5
  location: string;
  badge?: string; // e.g., High Demand
  className?: string;
};

function renderStars(rating: number) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  const star = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFB700" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.401 8.168L12 18.896l-7.335 3.868 1.401-8.168L.132 9.21l8.2-1.192L12 .587z" />
    </svg>
  );
  const halfStar = (
    <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="half-grad">
          <stop offset="50%" stopColor="#FFB700" />
          <stop offset="50%" stopColor="transparent" />
        </linearGradient>
      </defs>
      <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.401 8.168L12 18.896l-7.335 3.868 1.401-8.168L.132 9.21l8.2-1.192L12 .587z" fill="url(#half-grad)" stroke="#FFB700" />
    </svg>
  );
  const emptyStar = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFB700" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.401 8.168L12 18.896l-7.335 3.868 1.401-8.168L.132 9.21l8.2-1.192L12 .587z" />
    </svg>
  );
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: full }).map((_, i) => (
        <span key={`f-${i}`}>{star}</span>
      ))}
      {half === 1 && <span key="half">{halfStar}</span>}
      {Array.from({ length: empty }).map((_, i) => (
        <span key={`e-${i}`}>{emptyStar}</span>
      ))}
    </div>
  );
}

export function BillboardCard({ imageSrc, title, typeLabel, price, rating, location, badge, className }: BillboardCardProps) {
  return (
    <div className={clsx("relative w-full max-w-[388px]", className)}>
      <div className="relative h-[263px] w-full rounded-[40px] overflow-hidden">
        <div className="absolute inset-0" style={{ backgroundImage: `url('${imageSrc}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
        <div className="absolute inset-0 rounded-[40px] bg-gradient-to-b from-transparent to-black/35" />
        <div className="absolute left-4 top-10 inline-flex items-center gap-2 rounded-[15px] bg-white/25 px-3 h-6">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
          </svg>
          <span className="text-[11px] font-semibold text-white">{location}</span>
        </div>
        {badge && (
          <div className="absolute right-4 top-4 h-[24.72px] w-[92px] rounded-[2px] bg-[#7F6AF7] flex items-center justify-center">
            <span className="text-white text-[8px] font-medium">{badge}</span>
          </div>
        )}
      </div>

      <div className="relative -mt-[87px] w-full h-[195px] rounded-[30px] border border-[rgba(194,194,194,0.4)] bg-[#080411]/80 shadow-[0_0_9px_rgba(0,0,0,0.25)] p-5">
        <div className="text-white text-[18px] font-semibold">{title}</div>
        <div className="mt-2 text-[#98A9B8] text-[14px]">{typeLabel}</div>
        <div className="mt-3 flex items-center gap-2">
          {renderStars(rating)}
          <span className="text-[#98A9B8] text-[13px] leading-4">{rating.toFixed(1)}</span>
          <span className="text-[#98A9B8] text-[9px]">(Seen by 1.5M viewers monthly)</span>
        </div>
        <div className="mt-3 text-white text-[18px]">{price}</div>
      </div>
    </div>
  );
}

export default BillboardCard;


