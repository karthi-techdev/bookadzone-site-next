import React from "react";
import Navbar from "@/components/organisms/Navbar";
import Testimonials from "@/components/organisms/Testimonials";
import SubscribeCta from "@/components/organisms/SubscribeCta";
import Footer from "@/components/organisms/Footer";
import MapClient from "@/components/molecules/MapClient";
import CategorySelect from "@/components/molecules/CategorySelect";
import DateRange from "@/components/molecules/DateRange";

function ListingCard() {
  return (
    <div className="rounded-[20px] border border-white/15 bg-[#0B0A14]/85 p-4 md:p-5 text-white shadow-[0_6px_18px_rgba(0,0,0,0.25)] w-[420px] h-[260px] ">
      <div className="flex flex-col items-center text-center gap-3">
        <h3 className="text-[16px] md:text-[18px] font-semibold text-white">Focus Media</h3>
        <button className="px-4 py-2 rounded-[10px_18px] bg-black text-white text-[13px] font-medium border border-white/10 hover:bg-black/80 transition-colors">Book Now</button>
        <div className="text-white/80 text-[12px]">Medavakkam Flyover, (Urban)</div>
        <div className="mt-1 flex flex-wrap justify-center gap-2">
          <span className="px-2 py-1 rounded bg-black text-white text-[11px] border border-white/10">Unipole</span>
          <span className="px-2 py-1 rounded bg-black text-white text-[11px] border border-white/10">Rooftop</span>
          <span className="px-2 py-1 rounded bg-black text-white text-[11px] border border-white/10">Bus Shelter</span>
          <span className="px-2 py-1 rounded bg-black text-white text-[11px] border border-white/10">Metro Pillars</span>
          <span className="px-2 py-1 rounded bg-black text-white text-[11px] border border-white/10">Digital Screen</span>
          <span className="px-2 py-1 rounded bg-black text-white text-[11px] border border-white/10">Malls</span>
          <span className="px-2 py-1 rounded bg-black text-white text-[11px] border border-white/10">More Categories</span>
        </div>
        <div className="text-[13px] text-white">₹45,000 / per month</div>
      </div>
    </div>
  );
}

export function SearchTemplate() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Filters/Header bar */}
      <section className="container-page mt-4 md:mt-6">
        <div className="rounded-[12px_30px] border border-[#C2C2C2] bg-[#080411]/80 p-4 md:p-6 text-white">
          {/* top row */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 items-center">
            {/* Search */}
            <div>
            <span className="text-[12px] text-white/70">Search Location, Agencies, Banner id etc.</span>
              <label className="relative flex h-12 items-center rounded-[10px_24px] bg-[#0B0A14]/70 border border-white/10 px-4">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mr-2 opacity-80"><path d="M21 21l-4.35-4.35m1.35-5.15a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z" stroke="#C2C2C2" strokeWidth="2" strokeLinecap="round"/></svg>
                
                <input className="w-full bg-transparent outline-none placeholder-white/60 text-[14px]" placeholder="Search Location, Agencies, Banner id etc." />
              </label>
              {/* <div className="mt-1 text-[12px] text-white">Medavakkam, Chennai, TN</div> */}
            </div>
            {/* Category */}
            <CategorySelect />
            {/* Availability (date range with validation) */}
            <DateRange />
            {/* Spacer */}
            <div className="hidden lg:block" />
            {/* Search button */}
            <div className="lg:col-start-5 lg:row-start-auto">
              <button className="w-full h-12 rounded-[10px_24px] bg-[#7F6AF7] text-white font-semibold flex items-center justify-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M21 21l-4.35-4.35m1.35-5.15a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                Search
              </button>
            </div>
          </div>

          {/* divider */}
          <div className="mt-4 h-px w-full bg-white/10" />

          {/* bottom row */}
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4 items-center">
            {/* Price range mini graph (decorative) */}
            <div>
              <div className="flex items-center justify-between text-[12px] text-white/60">
                <span>Price Range</span>
                <span className="text-white/70">45k - 90k</span>
              </div>
              <div className="mt-2 h-8 w-full rounded-[10px] bg-gradient-to-r from-[#2a2250] to-[#1c1a2e] relative overflow-hidden">
                <svg viewBox="0 0 100 24" className="absolute inset-0 w-full h-full opacity-70">
                  <path d="M0 18 C 10 6, 20 21, 30 12 S 50 18, 60 10 80 20, 100 12" fill="none" stroke="#7F6AF7" strokeWidth="2" />
                </svg>
                <div className="absolute left-[18%] top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white" />
                <div className="absolute right-[18%] top-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-white" />
              </div>
            </div>
            {/* Location Type chips */}
            <div>
              <div className="text-[12px] text-white/60">Location Type</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  { label: "All", active: true },
                  { label: "Urban" },
                  { label: "Highway" },
                  { label: "Commercial" },
                  { label: "Others" },
                ].map((c) => (
                  <button key={c.label} className={(c.active ? "bg-[#7F6AF7] text-white" : "bg-white/5 text-white/80 hover:bg-white/10") + " px-4 h-9 rounded-[10px_18px] text-[12px] border border-white/10"}>
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            {/* Dimensions + Orientation + AI */}
            <div className="grid grid-cols-3 gap-2">
              <div className="h-10 flex items-center justify-between rounded-[10px_18px] bg-[#0B0A14]/70 border border-white/10 px-3 text-[13px]">
                <span className="opacity-90">40ft</span>
                <span>▾</span>
              </div>
              <div className="h-10 flex items-center justify-between rounded-[10px_18px] bg-[#0B0A14]/70 border border-white/10 px-3 text-[13px]">
                <span className="opacity-90">Portrait</span>
                <span>▾</span>
              </div>
              <button className="h-10 rounded-[10px_18px] bg-white/5 border border-white/10 text-[12px] flex items-center justify-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded bg-[#7F6AF7]"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2"/></svg></span>
                AI Recommended
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sort bar and two-column layout */}
      <section className="container-page mt-6">
        <div className="flex items-center justify-between text-white/80 text-[13px]">
          <span>Sort by</span>
          <div className="h-9 px-3 rounded-[10px_18px] bg-[#0B0A14]/70 border border-white/10 grid place-items-center">Ratings · High to Low ▾</div>
        </div>
      </section>

      <section className="container-page mt-4 flex flex-col lg:flex-row gap-6">
        {/* Left column - listings */}
        <div className="flex-1 space-y-4">
          <ListingCard />
          <ListingCard />
          <ListingCard />
        </div>
        {/* Right column - map */}
        <div className="lg:w-[60%] xl:w-[70%]">
          <MapClient className="shadow-[0_4px_20px_rgba(0,0,0,0.25)]" />
        </div>
      </section>

      <section className="mt-10">
        <Testimonials />
        <SubscribeCta />
      </section>

      <Footer />
    </div>
  );
}

export default SearchTemplate;


