"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cities } from "@/lib/data";
import { useState } from "react";
import { Card } from "./ui/card";

interface SearchAndLocationSectionProps {
  onLocationChange?: (locationId: string) => void;
}

export default function SearchAndLocationSection({
  onLocationChange,
}: SearchAndLocationSectionProps) {
  const [selectedLocation, setSelectedLocation] = useState("jakarta");

  const handleLocationClick = (locationId: string) => {
    setSelectedLocation(locationId);
    onLocationChange?.(locationId);
  };

  return (
    <section className="container mx-auto px-4 md:px-6 py-12 md:py-16">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
          Cars for rent
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          Jelajahi mobil yang tersedia di berbagai lokasi
        </p>
      </div>

      {/* Search Bar and Location Filters - United */}
      <Card className="max-w-4xl mx-auto p-2">
        {/* Search Bar */}
        <div className="mb-1">
          <div className="relative">
            <Input
              type="text"
              placeholder="Merek mobil, model, dan lainnya..."
              className="w-full h-12 md:h-14 pl-4 pr-14 text-base border-gray-300 focus:border-black"
            />
            <Button
              className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-black hover:bg-gray-800"
              size="icon"
            >
              <Search className="h-5 w-5 text-white" />
            </Button>
          </div>
        </div>

        {/* Location Filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-5">
          {cities.map((city) => (
            <Button
              key={city.id}
              onClick={() => handleLocationClick(city.id)}
              variant={selectedLocation === city.id ? "default" : "outline"}
              className={`rounded-full px-6 py-2 ${
                selectedLocation === city.id
                  ? "bg-black text-white hover:bg-gray-800"
                  : "bg-white text-black border-gray-300 hover:bg-gray-50"
              }`}
            >
              {city.name}
            </Button>
          ))}
        </div>
      </Card>
    </section>
  );
}
