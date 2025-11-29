"use client";

import { Button } from "@/components/ui/button";
import { cities } from "@/lib/data";
import { useState } from "react";

interface LocationFiltersProps {
  onLocationChange?: (locationId: string) => void;
}

export default function LocationFilters({ onLocationChange }: LocationFiltersProps) {
  const [selectedLocation, setSelectedLocation] = useState("jakarta");

  const handleLocationClick = (locationId: string) => {
    setSelectedLocation(locationId);
    onLocationChange?.(locationId);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 mb-8">
      <div className="flex flex-wrap gap-3 justify-center">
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
    </div>
  );
}

