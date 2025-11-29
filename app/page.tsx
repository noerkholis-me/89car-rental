"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import SearchAndLocationSection from "@/components/SearchAndLocationSection";
import CarCard from "@/components/CarCard";
import Footer from "@/components/Footer";
import { cars, cities } from "@/lib/data";

import { isFeatureEnabled } from "@/lib/featureFlags";

const MapComponent = isFeatureEnabled("interactiveMap")
  ? dynamic(() => import("@/components/MapComponent"), {
      ssr: false,
      loading: () => (
        <div className="container mx-auto px-4 md:px-6 mb-12">
          <div className="w-full h-[500px] md:h-[600px] rounded-lg border border-gray-200 bg-gray-100 flex items-center justify-center">
            <p className="text-gray-500">Memuat peta...</p>
          </div>
        </div>
      ),
    })
  : dynamic(() => import("@/components/MapComponent"), {
      ssr: true,
    });

export default function Home() {
  const [selectedLocation, setSelectedLocation] = useState("jakarta");

  const handleLocationChange = (locationId: string) => {
    setSelectedLocation(locationId);
  };

  const selectedCity = cities.find((city) => city.id === selectedLocation);
  const filteredCars = cars.filter(
    (car) => car.location.toLowerCase() === selectedCity?.name.toLowerCase()
  );
  const displayCars = filteredCars.length > 0 ? filteredCars : cars;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <SearchAndLocationSection onLocationChange={handleLocationChange} />
        <MapComponent
          center={selectedCity?.coordinates as [number, number]}
          zoom={12}
        />

        {/* Car Listings */}
        <section className="container mx-auto px-4 md:px-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
