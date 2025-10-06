"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
// removed unused imports

export function Navbar() {
  return (
    <header className="w-full relative bottom-6">
      <div className="container-page ">
        <div className="relative h-[78px] rounded-[5px_30px] border border-[#C2C2C2]/100 bg-[#080411]/80">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 pl-9">
            <Link href="/" className="flex items-center">
              <Image src="/media/images/bookadzone-logo.png" alt="BookAdZone" width={236} height={41} priority style={{ height: "auto" }} />
            </Link>
          </div>
          <div className="absolute left-[32.99%] right-[4.17%] top-1/2 -translate-y-1/2 flex items-center gap-10 pr-4">
            <Link href="/discover" className="flex items-center gap-2 text-[17px] font-semibold text-[#7F6AF7] cursor-pointer">
              <span>Discover</span>
            </Link>
            <Link href="/search" className="flex items-center gap-2 text-[17px] font-bold text-white transition-colors duration-200 hover:text-[#7F6AF7] cursor-pointer">
              <span>Search</span>
            </Link>
            <Link href="/categories" className="flex items-center gap-2 text-[17px] font-semibold text-white transition-colors duration-200 hover:text-[#7F6AF7] cursor-pointer">
              <span>Categories</span>
            </Link>
            <Link href="/how-it-works" className="flex items-center gap-2 text-[17px] font-semibold text-white transition-colors duration-200 hover:text-[#7F6AF7] cursor-pointer">
              <span>How it works?</span>
            </Link>
          </div>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-3">
            <Link href="/login" className="inline-flex items-center justify-center px-4 py-3 rounded-[5px_20px] bg-[#7F6AF7] text-white text-[14px] font-semibold">Login</Link>
            <Link href="/create-account" className="inline-flex items-center justify-center px-4 py-3 rounded-[5px_20px] bg-[#7F6AF7] text-white text-[14px] font-semibold">Create Account</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;


