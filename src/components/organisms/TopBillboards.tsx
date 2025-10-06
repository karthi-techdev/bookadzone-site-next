import React from "react";
import BillboardCard from "@/components/molecules/BillboardCard";

export function TopBillboards() {
  const cards = [
    {
      imageSrc: "/BookAdZone-booking-mock-8.jpg",
      title: "Focus Media, 40*20 ft BillBoard",
      typeLabel: "Unipole",
      price: "₹45,000 /per month",
      rating: 4.5,
      location: "Medavakkam Flyover",
      badge: "High Demand",
    },
    {
      imageSrc: "/BookAdZone-booking-mock-8.jpg",
      title: "Focus Media, 40*20 ft BillBoard",
      typeLabel: "Unipole",
      price: "₹45,000 /per month",
      rating: 4.5,
      location: "Medavakkam Flyover",
      badge: "High Demand",
    },
    {
      imageSrc: "/BookAdZone-booking-mock-8.jpg",
      title: "Focus Media, 40*20 ft BillBoard",
      typeLabel: "Unipole",
      price: "₹45,000 /per month",
      rating: 4.5,
      location: "Medavakkam Flyover",
      badge: "High Demand",
    },
  ];

  return (
    <section className="container-page pt-10">
      <div className="flex items-center justify-between">
        <h2 className="text-[19px] font-semibold text-white">Top Billboards in your locations</h2>
        <div className="flex items-center gap-3">
          <div className="h-[2px] w-4 bg-white" />
          <div className="h-[2px] w-4 bg-[#98A9B8] rotate-180" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
        {cards.map((c, i) => (
          <BillboardCard
            key={i}
            {...c}
            className={i === 1 ? "scale-[1.15]" : "scale-[0.9]"}
          />
        ))}
      </div>
    </section>
  );
}

export default TopBillboards;


