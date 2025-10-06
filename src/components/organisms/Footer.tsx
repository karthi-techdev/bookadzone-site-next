import React from "react";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <>
    <footer className="w-full mt-1">
      <div className="container-page">
        <div className="relative rounded-[47px] border border-[rgba(194,194,194,0.4)] bg-[#080411]/80">
          {/* Top utility links row */}
          <div className="px-8 md:px-12 lg:px-16 pt-6">
            <div className="flex flex-wrap items-center justify-center gap-x-26 gap-y-3 text-[#C1C1C1] text-[14px] md:text-[15px] font-medium">
              <a href="#" className="cursor-pointer text-purple-fixed">Your Account</a>
              <a href="#" className="cursor-pointer hover-text-purple">Customer Service</a>
              <a href="#" className="cursor-pointer hover-text-purple">Login as Advertiser</a>
              <a href="#" className="cursor-pointer hover-text-purple">Login as Agency</a>
              <a href="#" className="cursor-pointer hover-text-purple">Login as Graphic Designer</a>
            </div>
            <div className="mt-6 h-px w-full bg-[rgba(194,194,194,0.4)]" />
          </div>

          <div className="px-8 md:px-12 lg:px-16 pt-8 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              <div>
                <div className="text-white" style={{fontFamily: "Expressa-Serial, var(--font-poppins)", fontSize: 45, lineHeight: "16px"}}>bookadzone.</div>
                <p className="mt-4 text-white text-[15px] leading-[23px] max-w-[440px]">
                Browse thousands of billboard locations across cities and prime spots. Find the one that best fits your campaign needs.
                </p>
                <div className="mt-6 flex gap-1">
                  <img
                    src="/media/images/google.png"
                    alt="Get it on Google Play"
                    className="h-[57px] w-[126.6px] object-contain rounded-[12px] bg-black"
                  />
                  <img
                    src="/media/images/apple.png"
                    alt="Download on the App Store"
                    className="h-[57px] w-[126.6px] object-contain rounded-[12px] bg-black"
                  />
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-[43px] w-[43px] grid place-items-center rounded-[5px_10px] border border-[#D3EEFF] bg-[#7F6AF7]">
                    {/* email icon */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 6l-10 7L2 6" stroke="#FFFFFF" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                  <div className="h-[43px] w-[43px] grid place-items-center rounded-[5px_10px] border border-[#C1C1C1] bg-[#080411]">
                    {/* linkedin */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#98A9B8" xmlns="http://www.w3.org/2000/svg"><path d="M6.94 6.5A2.44 2.44 0 1 1 4.5 4.06 2.44 2.44 0 0 1 6.94 6.5zM7 8.89H2.89V21H7zM13.33 8.89h-4.1V21h4.1v-6.13c0-3.4 4.4-3.68 4.4 0V21h4.1v-7.47c0-6.2-6.77-5.96-8.5-2.92z"/></svg>
                  </div>
                  <div className="h-[43px] w-[43px] grid place-items-center rounded-[5px_10px] border border-[#C1C1C1] bg-[#080411]">
                    {/* twitter */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#98A9B8" xmlns="http://www.w3.org/2000/svg"><path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.29 4.29 0 0 0 1.88-2.37 8.58 8.58 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9 12.15 12.15 0 0 1-8.82-4.47 4.28 4.28 0 0 0 1.32 5.71 4.25 4.25 0 0 1-1.94-.54v.06c0 2.08 1.48 3.82 3.44 4.21a4.3 4.3 0 0 1-1.93.07 4.29 4.29 0 0 0 4 2.98A8.6 8.6 0 0 1 2 19.54 12.13 12.13 0 0 0 8.56 21c7.2 0 11.15-5.96 11.15-11.14 0-.17 0-.35-.01-.52A7.97 7.97 0 0 0 22.46 6z"/></svg>
                  </div>
                  <div className="h-[43px] w-[43px] grid place-items-center rounded-[5px_10px] border border-[#C1C1C1] bg-[#080411]">
                    {/* facebook */}
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#98A9B8" xmlns="http://www.w3.org/2000/svg"><path d="M22 12A10 10 0 1 0 10.75 21.9v-6.9H8v-3h2.75V9.5c0-2.7 1.6-4.2 4.06-4.2 1.18 0 2.4.21 2.4.21v2.64h-1.35c-1.33 0-1.74.83-1.74 1.68V12H17l-.48 3h-2.1v6.9A10 10 0 0 0 22 12z"/></svg>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 md:grid-cols-3 gap-10 md:col-span-3">
                <div className="ml-35">
                  <div className="text-white text-[18px] font-bold">Main Links</div>
                  <ul className="mt-3 space-y-2 text-white text-[18px] font-medium">
                    <li><a href="#" className="cursor-pointer hover-text-purple">Home</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">About us</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">Services</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">Blog</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">Careers</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">Contact us</a></li>
                  </ul>
                </div>
                <div className="ml-30">
                  <div className="text-white text-[18px] font-bold">Important Links</div>
                  <ul className="mt-3 space-y-2 text-white text-[18px] font-medium">
                    <li><a href="#" className="cursor-pointer hover-text-purple">Map view</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">Listings</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">Categories</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">Recommended</a></li>
                  </ul>
                </div>
                <div className="ml-20">
                  <div className="text-white text-[18px] font-bold">Other Links</div>
                  <ul className="mt-3 space-y-2 text-white text-[18px] font-medium">
                    <li><a href="#" className="cursor-pointer hover-text-purple">Privacy Policy</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">Terms & Conditions</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">Faq’s</a></li>
                    <li><a href="#" className="cursor-pointer hover-text-purple">How it works?</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
    <div className="px-8 md:px-12 lg:px-16 pb-8 pt-7">
      <div className="text-center text-white text-[17px] font-medium">© {year} BookAdZone. All rights reserved.</div>
    </div>
    </>
  );
}

export default Footer;


