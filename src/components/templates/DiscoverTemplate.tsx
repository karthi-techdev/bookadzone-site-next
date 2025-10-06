import React from "react";
import Navbar from "@/components/organisms/Navbar";
import Footer from "@/components/organisms/Footer";
import Hero from "@/components/organisms/Hero";
import PopularCategories from "@/components/organisms/PopularCategories";
import TopBillboards from "@/components/organisms/TopBillboards";
import Steps from "@/components/organisms/Steps";
import TrustedBy from "@/components/organisms/TrustedBy";
import Testimonials from "@/components/organisms/Testimonials";
import SubscribeCta from "@/components/organisms/SubscribeCta";

export function DiscoverTemplate() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PopularCategories />
        <TopBillboards />
        <Steps />
        <TrustedBy />
        <Testimonials />
        <SubscribeCta />
      </main>
      <Footer />
    </div>
  );
}

export default DiscoverTemplate;


