import React from "react";

export function SubscribeCta() {
  return (
    <section className="container-page pt-16 pb-20">
      <div className="text-center max-w-[900px] mx-auto">
        <h3 className="text-white text-[45px] font-semibold leading-[56px]">Get The Latest<span className="text-black"> Update’s and deals.</span></h3>
        <p className="mt-3 text-white text-[17px] leading-[23px]">
          Stay updated with the latest travel tips, blog postis, and exclusive deals Subscribe to our newsletter and never miss an update
        </p>
        <div className="relative mx-auto mt-6 h-[76px] max-w-[900px] rounded-[10px_50px] border border-[rgba(194,194,194,0.4)] bg-[#080411]/80 shadow-[0_2px_9px_rgba(0,0,0,0.15)]">
          <div className="absolute left-8 top-1/2 -translate-y-1/2 text-[#98A9B8]">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4h16v16H4z" fill="none" />
              <path d="M22 6l-10 7L2 6" stroke="#98A9B8" strokeWidth="2" fill="none" />
            </svg>
          </div>
          <input
            placeholder="Enter your E-mail Address"
            className="absolute left-0 top-0 h-full w-[calc(100%-286px)] pl-[74px] pr-4 bg-transparent text-[21px] text-[#98A9B8] outline-none"
          />
          <button className="absolute right-0 top-0 h-full w-[286px] rounded-[10px_50px] bg-[#7F6AF7] border border-[rgba(0,155,255,0.1)] text-white text-[25px] font-medium">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}

export default SubscribeCta;


