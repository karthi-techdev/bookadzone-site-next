"use client";

import React from "react";
import dynamic from "next/dynamic";

const LeafletMap = dynamic(() => import("./Map"), { ssr: false });

type Props = {
  className?: string;
};

export default function MapClient({ className }: Props) {
  return <LeafletMap className={className} />;
}


