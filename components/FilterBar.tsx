"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Button } from "./ui/button";
import { RotateCcw } from "lucide-react";

interface FilterBarProps {
  filters: {
    type: string;
    transmission: string;
    seats: string;
    price: string;
    sort: string;
  };
  onFilterChange: (key: string, value: string) => void;
  onReset: () => void;
}

export default function FilterBar({
  filters,
  onFilterChange,
  onReset,
}: FilterBarProps) {
  const hasActiveFilters = Object.entries(filters).some(
    ([key, value]) => key !== "sort" && value !== "all"
  );

  return (
    <div className="flex flex-wrap items-center gap-3 mb-6">
      {/* Type Filter */}
      <Select
        value={filters.type}
        onValueChange={(value) => onFilterChange("type", value)}
      >
        <SelectTrigger className="w-[140px] bg-white">
          <SelectValue placeholder="Car Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="mpv">MPV</SelectItem>
          <SelectItem value="suv">SUV</SelectItem>
        </SelectContent>
      </Select>

      {/* Transmission Filter */}
      <Select
        value={filters.transmission}
        onValueChange={(value) => onFilterChange("transmission", value)}
      >
        <SelectTrigger className="w-[160px] bg-white">
          <SelectValue placeholder="Transmission" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Transmission</SelectItem>
          <SelectItem value="manual">Manual</SelectItem>
          <SelectItem value="automatic">Automatic/CVT</SelectItem>
        </SelectContent>
      </Select>

      {/* Seats Filter */}
      <Select
        value={filters.seats}
        onValueChange={(value) => onFilterChange("seats", value)}
      >
        <SelectTrigger className="w-[120px] bg-white">
          <SelectValue placeholder="Seats" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Seats</SelectItem>
          <SelectItem value="5">5 Seater</SelectItem>
          <SelectItem value="7">7 Seater</SelectItem>
        </SelectContent>
      </Select>

      {/* Price Range Filter */}
      <Select
        value={filters.price}
        onValueChange={(value) => onFilterChange("price", value)}
      >
        <SelectTrigger className="w-[160px] bg-white">
          <SelectValue placeholder="Price Range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Prices</SelectItem>
          <SelectItem value="budget">Budget (&lt; 400k)</SelectItem>
          <SelectItem value="mid">Mid (400k - 550k)</SelectItem>
          <SelectItem value="premium">Premium (&gt; 550k)</SelectItem>
        </SelectContent>
      </Select>

      {/* Sort */}
      <Select
        value={filters.sort}
        onValueChange={(value) => onFilterChange("sort", value)}
      >
        <SelectTrigger className="w-[180px] bg-white">
          <SelectValue placeholder="Sort By" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="default">Default</SelectItem>
          <SelectItem value="price-asc">Price: Low to High</SelectItem>
          <SelectItem value="price-desc">Price: High to Low</SelectItem>
          <SelectItem value="newest">Newest First</SelectItem>
        </SelectContent>
      </Select>

      {/* Reset Button */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={onReset}
          className="gap-2 bg-white hover:bg-gray-50"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      )}
    </div>
  );
}
