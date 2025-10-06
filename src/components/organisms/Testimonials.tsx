import React from "react";
import Image from "next/image";

export function Testimonials() {
  return (
    <section className="container-page pt-12">
      <div className="relative mx-auto max-w-[1344px] h-[324px] rounded-[20px] overflow-hidden shadow">
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute left-0 top-0 h-full w-[582px] rounded-[20px_200px_200px_20px] overflow-hidden">
          <div className="absolute inset-0 bg-[url('/media/images/banner.png')] bg-cover bg-center " />
        </div>
        <div className="absolute left-[641px] top-[73px] text-[#ffffff]">
          <div className="text-[31px] font-semibold">Book your Ad Space efficiently at bookadzone</div>
          <div className="mt-2 text-[19px]">Download the app now!</div>
          <div className="mt-4 flex gap-4">
            <Image
              src="/media/images/apple.png"
              alt="Download on the App Store"
              width={167}
              height={57}
              className="rounded-[12px] bg-black object-contain"
              style={{ height: "auto", width: "167px" }}
            />
            <Image
              src="/media/images/google.png"
              alt="Get it on Google Play"
              width={167}
              height={57}
              className="rounded-[12px] bg-black object-contain"
              style={{ height: "auto", width: "167px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
export default Testimonials;


