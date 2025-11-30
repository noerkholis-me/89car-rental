"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { isFeatureEnabled } from "@/lib/featureFlags";
// import { mapPointsOfInterest } from "@/lib/data";
import type L from "leaflet";

interface MapComponentProps {
  center?: [number, number];
  zoom?: number;
}

// Static Map Placeholder Component
function StaticMapPlaceholder() {
  return (
    <div className="container mx-auto px-4 md:px-6 mb-12">
      <div className="w-full h-[500px] md:h-[600px] rounded-lg border border-gray-200 overflow-hidden bg-gray-100 relative">
        {/* Static map image - using Unsplash map image */}
        <div className="w-full h-full relative">
          <Image
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=800&fit=crop&q=80"
            alt="Peta Jakarta, Indonesia"
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          {/* Optional overlay for better text readability if needed */}
          <div className="absolute inset-0 bg-linear-to-t from-white/20 to-transparent pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

// Interactive Map Component
// function InteractiveMap({
//   center,
//   zoom,
// }: {
//   center: [number, number];
//   zoom: number;
// }) {
//   const mapRef = useRef<L.Map | null>(null);
//   const mapContainerRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     if (!mapContainerRef.current || mapRef.current) return;

//     // Dynamically import Leaflet only when needed
//     import("leaflet").then((leaflet) => {
//       const L = leaflet.default;
//       // Import CSS separately (side effect)
//       if (typeof window !== "undefined") {
//         // eslint-disable-next-line @typescript-eslint/ban-ts-comment
//         // @ts-ignore - CSS import doesn't have types
//         import("leaflet/dist/leaflet.css");
//       }

//       // Fix for default marker icons in Next.js
//       // eslint-disable-next-line @typescript-eslint/no-explicit-any
//       delete (L.Icon.Default.prototype as any)._getIconUrl;
//       L.Icon.Default.mergeOptions({
//         iconRetinaUrl:
//           "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
//         iconUrl:
//           "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
//         shadowUrl:
//           "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
//       });

//       // Initialize map
//       const map = L.map(mapContainerRef.current!).setView(center, zoom);
//       mapRef.current = map;

//       // Add tile layer
//       L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
//         attribution:
//           '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
//         maxZoom: 19,
//       }).addTo(map);

//       // Add markers for points of interest
//       mapPointsOfInterest.forEach((poi) => {
//         const marker = L.marker(poi.coordinates).addTo(map);
//         marker.bindPopup(`<b>${poi.name}</b><br/>${poi.type}`);
//       });
//     });

//     return () => {
//       if (mapRef.current) {
//         mapRef.current.remove();
//         mapRef.current = null;
//       }
//     };
//   }, [center, zoom]);

//   return (
//     <div className="container mx-auto px-4 md:px-6 mb-12">
//       <div
//         ref={mapContainerRef}
//         className="w-full h-[500px] md:h-[600px] rounded-lg border border-gray-200 overflow-hidden"
//         style={{ zIndex: 0 }}
//       />
//     </div>
//   );
// }

// Main Map Component
// export default function MapComponent({
//   center = [-6.2088, 106.8456] as [number, number], // Jakarta default
//   zoom = 12,
// }: MapComponentProps) {
//   const isInteractive = isFeatureEnabled("interactiveMap");

//   if (isInteractive) {
//     return <InteractiveMap center={center} zoom={zoom} />;
//   }

//   return <StaticMapPlaceholder />;
// }
