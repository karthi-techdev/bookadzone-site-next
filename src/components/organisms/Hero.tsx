import React from "react";

export function Hero() {
  return (
    <section className="relative container-page pt-8 md:pt-10 pb-6">
      <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="relative">
          <h1 className="text-[49px] leading-[63px] font-semibold max-w-[566px] text-white">
            Start searching your AdZone Now!
          </h1>

          <div className="relative mt-6 w-full max-w-[610px] h-[78px]">
            <div className="absolute inset-0 rounded-[5px_40px] border border-[rgba(194,194,194,0.4)] bg-[#080411]/70 shadow-[0_7px_13px_rgba(0,0,0,0.08)]" />

            <div className="absolute left-[34px] top-1/2 -translate-y-1/2 text-[#98A9B8]">
              {/* search icon */}
              <svg width="31" height="31" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="-scale-x-100">
                <circle cx="22" cy="22" r="10" stroke="#98A9B8" strokeWidth="2" />
                <path d="M31 31L40 40" stroke="#98A9B8" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>

            <input
              placeholder="Search for BillBoards, Agencies etc"
              className="absolute left-0 top-0 h-full w-[calc(100%-190px)] pl-[90px] pr-4 text-[17px] font-medium text-[#98A9B8] bg-transparent outline-none"
            />

            <button className="absolute right-0 top-0 h-full w-[182.42px] rounded-[5px_40px] bg-[#7F6AF7] border border-[rgba(0,155,255,0.1)] text-white text-[18px] font-semibold flex items-center justify-center gap-2">
              <span>Search</span>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-90">
                <path d="M12 4l6 8-6 8M6 12h12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="mt-8">
            <h2 className="text-[19px] font-semibold text-white">Top Billboards in your locations</h2>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-[651px]">
          <div className="h-[180px] rounded-[25px] bg-[url('/media/images/sec%203.png')] bg-contain bg-no-repeat bg-center shadow-[0_0_9px_rgba(0,0,0,0.25)]" />
            <div className="h-[180px] rounded-[25px] bg-[url('/media/images/sec%203.png')] bg-contain bg-no-repeat bg-center shadow-[0_0_9px_rgba(0,0,0,0.25)]" />
            <div className="h-[180px] rounded-[25px] bg-[url('/media/images/sec%203.png')] bg-contain bg-no-repeat bg-center shadow-[0_0_9px_rgba(0,0,0,0.25)]" />
          </div>
        </div>

        <div className="relative mt-6 lg:mt-0">
          <div className="h-[558px] w-full max-w-[708px] rounded-[50px] bg-[url('/media/images/home%20map.png')] bg-cover bg-center shadow-[0_4px_20px_rgba(0,0,0,0.1)]" />
        </div>
      </div>
    </section>
  );
}

export default Hero;


