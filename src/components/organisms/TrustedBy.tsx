"use client"
import React from "react";
import Image from "next/image";
function TestimonialsCarousel() {
  const cards = [
    {
      name: "Rahul Sharma",
      title: "Marketing Head, Nike",
      text:
        "Booking ad spaces has never been this easy! The platform is intuitive, and I could find the perfect location in minutes. Highly recommend it!",
      avatar: "/media/images/sec%201.png",
    },
    {
      name: "Ananya Gupta",
      title: "Brand Manager, Adidas",
      text:
        "Seamless experience and great inventory. We quickly shortlisted top locations with accurate pricing and visibility data.",
      avatar: "/media/images/sec%202.png",
    },
    {
      name: "Vikram Rao",
      title: "Growth Lead, Puma",
      text:
        "Exceptional support and a smooth booking workflow. Our campaign went live on time and delivered great reach.",
      avatar: "/media/images/sec%202.png",
    },
  ];

  const [active, setActive] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setActive((p) => (p + 1) % cards.length), 2200);
    return () => clearInterval(t);
  }, [cards.length]);

  return (
    <div className="mt-8 overflow-hidden">
      <div className="grid grid-flow-col auto-cols-[minmax(280px,1fr)] gap-6 justify-center">
        {cards.map((c, i) => (
          <div
            key={i}
            className={
              "rounded-[24px] border border-white/10 bg-[#0B0A14]/80 p-6 transition-transform duration-500 " +
              (i === active ? "scale-[1.06]" : "scale-[0.94] opacity-85")
            }
          >
            <div className="flex items-center gap-4">
              <div
                className="h-16 w-16 rounded-[14px] bg-cover bg-center"
                style={{ backgroundImage: `url('${c.avatar}')` }}
              />
              <div>
                <div className="text-white font-semibold">{c.name}</div>
                <div className="text-[#98A9B8] text-sm">{c.title}</div>
              </div>
            </div>
            <p className="mt-4 text-white/90 text-[14px] leading-6">{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TrustedBy() {
  return (
    <section className="container-page pt-16">
      <div className="relative mx-auto max-w-[1380px] h-[510px] rounded-[60px] border border-[rgba(194,194,194,0.4)] shadow-[0_0_10px_rgba(0,0,0,0.25)] overflow-hidden bg-[url('/media/images/banner.png')] bg-cover bg-center">
        {/* overlay card */}
        <div className="absolute left-8 md:left-16 top-10 md:top-16 w-[92%] md:w-[560px] rounded-[30px] bg-[#0B0A14]/85 border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.35)] p-6 md:p-8">
          <div className="text-white text-[28px] md:text-[34px] font-semibold leading-tight">Grow Your Business<br />with Us!</div>
          <p className="mt-4 text-white/85 text-[14px] leading-6">
            Join our platform and connect with top advertisers looking for premium billboard spaces. Register as an
            agency and start monetizing your locations effortlessly.
          </p>
          <div className="mt-5 space-y-3">
            <div className="flex items-center gap-3 text-white/90 text-[14px]">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 border border-white/20">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17l-5-5" stroke="#7F6AF7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </span>
              Hassle-Free Registration
            </div>
            <div className="flex items-center gap-3 text-white/90 text-[14px]">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 border border-white/20">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 4h16v12H4z" stroke="#7F6AF7" strokeWidth="2"/><path d="M2 20h20" stroke="#7F6AF7" strokeWidth="2"/></svg>
              </span>
              Access to Premium Advertisers
            </div>
            <div className="flex items-center gap-3 text-white/90 text-[14px]">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 border border-white/20">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12a5 5 0 1 0-5-5" stroke="#7F6AF7" strokeWidth="2"/><path d="M2 22a8 8 0 0 1 20 0" stroke="#7F6AF7" strokeWidth="2"/></svg>
              </span>
              Dedicated Support for Agencies
            </div>
          </div>
          <div className="mt-6">
            <a href="#" className="inline-flex items-center justify-center gap-2 px-5 h-[48px] rounded-[12px_24px] bg-[#7F6AF7] text-white text-[15px] font-medium">
              Register as an Agency
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 12h14m-6-6l6 6-6 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="h-10" />
      <h1 className="text-center text-white text-[30px] font-semibold">Trusted by 4000+ Advertisers</h1>
      {/* Testimonials carousel */}
      <TestimonialsCarousel />
      <div className="mt-4 flex flex-col items-center text-[#98A9B8]">
        <h2 className="text-center text-white text-[19px] font-semibold">TRUSTED BY MORE THAN 300,000 TOP ADEVERTISING AGENCIES & BRANDS</h2>
        <div className="mt-2 flex items-center justify-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium text-center">4.9 ratings</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-[31.65px] w-[31.65px] rounded bg-[#98A9B8]/20" />
            <span className="text-[13px] font-medium text-center">5000 + hoardings and billboard etc</span>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center justify-center">
        <Image
          src="/media/images/partner.png"
          alt="Partners"
          width={860}
          height={160}
          className="max-w-full h-auto object-contain"
          priority
        />
      </div>
    </section>
  );
}

export default TrustedBy;


