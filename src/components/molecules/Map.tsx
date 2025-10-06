'use client';

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React-Leaflet
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface BillboardLocation {
  id: string;
  name: string;
  location: string;
  price: string;
  type: string;
  size: string;
  orientation: string;
  position: [number, number];
}

interface MapProps {
  className?: string;
}

const sampleBillboards: BillboardLocation[] = [
  {
    id: '1',
    name: 'Focus Media',
    location: 'Medavakkam Flyover',
    price: '₹45,000 / per month',
    type: 'Unipole',
    size: '40ft',
    orientation: 'Portrait',
    position: [12.9716, 80.2207], // Chennai coordinates
  },
  {
    id: '2',
    name: 'Prime Advertising',
    location: 'Anna Salai',
    price: '₹65,000 / per month',
    type: 'Hoarding',
    size: '60ft',
    orientation: 'Landscape',
    position: [13.0827, 80.2707],
  },
  {
    id: '3',
    name: 'City Lights',
    location: 'Mount Road',
    price: '₹85,000 / per month',
    type: 'LED',
    size: '80ft',
    orientation: 'Portrait',
    position: [13.0839, 80.2700],
  },
];

const MAP_CENTER: [number, number] = [12.9716, 80.2207];

function ResizeHandler() {
  const map = useMap();
  useEffect(() => {
    // Defer to next tick so layout has settled
    setTimeout(() => {
      map.invalidateSize();
    }, 0);
  }, [map]);
  return null;
}

function MapComponent({ className = '' }: MapProps) {
  return (
    <div className={`relative w-full ${className}`}>
      <MapContainer
        center={MAP_CENTER}
        zoom={12}
        className="h-full w-full rounded-[15px]"
      >
        <ResizeHandler />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {sampleBillboards.map((billboard) => (
          <Marker key={billboard.id} position={billboard.position}>
            <Popup>
              <div className="p-3 min-w-[180px]">
                <h3 className="font-semibold text-[14px] text-gray-800 mb-2">
                  {billboard.name}
                </h3>
                <div className="text-[12px] text-gray-600 mb-2">
                  {billboard.location}
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                  <span className="px-2 py-1 rounded bg-purple-100 text-purple-800 text-[10px]">
                    {billboard.type}
                  </span>
                  <span className="px-2 py-1 rounded bg-blue-100 text-blue-800 text-[10px]">
                    {billboard.size}
                  </span>
                </div>
                <div className="text-[12px] font-medium text-gray-800 mb-2">
                  {billboard.price}
                </div>
                <button className="w-full px-3 py-2 rounded-[8px] bg-[#7F6AF7] text-white text-[12px] font-medium hover:bg-[#6B5AE8] transition-colors">
                  Book Now
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default React.memo(MapComponent);
