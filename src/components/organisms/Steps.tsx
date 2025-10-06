import React from "react";

export function Steps() {
  const items = [
    {
      title: "Find the Perfect Location",
      desc:
        "Browse thousands of billboard locations across cities and prime spots. Find the one that best fits your campaign needs.",
    },
    {
      title: "Compare & Choose",
      desc:
        "Easily compare pricing, visibility, and traffic data. Get the best value for your ad placements.",
    },
    {
      title: "Book & Go Live",
      desc:
        "Secure your billboard in just a few clicks. Upload your ad and get it live in no time!",
    },
  ];

  return (
    <section className="container-page pt-20">
      <div className="text-center">
        <h2 className="text-[43px] leading-[54px] font-semibold text-white">
          Three Easy Steps to Book
        </h2>
        <div className="text-[43px] leading-[54px] font-semibold text-black">Your Billboard</div>
      </div>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-12 max-w-[1232px] mx-auto">
        {items.map((s, idx) => (
          <div key={idx} className="px-6">
            <div className="relative mx-auto h-[180px] w-[180px]">
              <div className="absolute inset-0 rounded-full bg-[#7F6AF7]/60" />
              <div className="absolute -left-6 -top-6 h-[72px] w-[110px] rounded-[14px] bg-white/10 backdrop-blur-sm border border-white/20" />
              <div className="absolute right-0 top-8 h-[110px] w-[150px] rounded-[14px] bg-white/5 border border-white/15" />
              <div className="absolute -right-4 bottom-2 h-[74px] w-[120px] rounded-[14px] bg-white/5 border border-white/15" />
            </div>
            <div className="mt-6 text-center">
              <div className="text-[20px] md:text-[23px] font-medium text-white">{s.title}</div>
              <p className="mt-3 text-[14px] leading-6 text-white/90">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Steps;


