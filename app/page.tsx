"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Header from "@/components/Header";
import SimpleSearch from "@/components/SimpleSearch";
import FilterBar from "@/components/FilterBar";
import Pagination from "@/components/Pagination";
import CarCard from "@/components/CarCard";
import Footer from "@/components/Footer";
import { cars } from "@/lib/data";

const ITEMS_PER_PAGE = 8;

function SearchContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [filters, setFilters] = useState({
    type: searchParams.get("type") || "all",
    transmission: searchParams.get("transmission") || "all",
    seats: searchParams.get("seats") || "all",
    price: searchParams.get("price") || "all",
    sort: searchParams.get("sort") || "default",
  });
  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.get("page") || "1")
  );

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (searchQuery) params.set("search", searchQuery);
    if (filters.type !== "all") params.set("type", filters.type);
    if (filters.transmission !== "all") params.set("transmission", filters.transmission);
    if (filters.seats !== "all") params.set("seats", filters.seats);
    if (filters.price !== "all") params.set("price", filters.price);
    if (filters.sort !== "default") params.set("sort", filters.sort);
    if (currentPage > 1) params.set("page", currentPage.toString());

    const queryString = params.toString();
    const newUrl = queryString ? `/?${queryString}` : "/";
    
    router.replace(newUrl, { scroll: false });
  }, [searchQuery, filters, currentPage, router]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1); // Reset to page 1 when filters change
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetFilters = () => {
    setSearchQuery("");
    setFilters({
      type: "all",
      transmission: "all",
      seats: "all",
      price: "all",
      sort: "default",
    });
    setCurrentPage(1);
  };

  // Filter and sort cars
  const { filteredAndSortedCars, totalPages } = useMemo(() => {
    const result = cars.filter((car) => {
      // Search Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          car.make.toLowerCase().includes(query) ||
          car.model.toLowerCase().includes(query) ||
          car.fullName.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Type Filter
      if (filters.type !== "all" && car.bodyType.toLowerCase() !== filters.type) {
        return false;
      }

      // Transmission Filter
      if (filters.transmission !== "all") {
        const isManual = car.transmission?.toLowerCase().includes("manual");
        if (filters.transmission === "manual" && !isManual) return false;
        if (filters.transmission === "automatic" && isManual) return false;
      }

      // Seats Filter
      if (filters.seats !== "all" && car.seats !== parseInt(filters.seats)) {
        return false;
      }

      // Price Filter
      if (filters.price !== "all") {
        const price = car.pricePerDay;
        if (filters.price === "budget" && price >= 400000) return false;
        if (filters.price === "mid" && (price < 400000 || price > 550000)) return false;
        if (filters.price === "premium" && price <= 550000) return false;
      }

      return true;
    });

    // Sort
    if (filters.sort === "price-asc") {
      result.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (filters.sort === "price-desc") {
      result.sort((a, b) => b.pricePerDay - a.pricePerDay);
    } else if (filters.sort === "newest") {
      result.sort((a, b) => b.year - a.year);
    }

    const total = Math.ceil(result.length / ITEMS_PER_PAGE);
    
    return {
      filteredAndSortedCars: result,
      totalPages: total,
    };
  }, [searchQuery, filters]);

  // Paginate
  const paginatedCars = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredAndSortedCars.slice(startIndex, endIndex);
  }, [filteredAndSortedCars, currentPage]);

  const hasActiveFilters = searchQuery || Object.entries(filters).some(
    ([key, value]) => key !== "sort" && value !== "all"
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        {/* Search Section */}
        <section className="container mx-auto px-4 md:px-6 py-12 md:py-16">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
              Cars for rent
            </h1>
            <p className="text-lg md:text-xl text-gray-600">
              Choose from our wide selection of quality vehicles in Batam
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <SimpleSearch onSearch={setSearchQuery} value={searchQuery} />
          </div>
        </section>

        {/* Car Listings */}
        <section className="container mx-auto px-4 md:px-6 py-12 pt-0">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-bold mb-1">
                {filteredAndSortedCars.length} {filteredAndSortedCars.length === 1 ? 'Car' : 'Cars'} Available
              </h2>
              {hasActiveFilters && (
                <p className="text-sm text-gray-600">
                  Filtered results
                </p>
              )}
            </div>
            <FilterBar 
              filters={filters} 
              onFilterChange={handleFilterChange} 
              onReset={resetFilters} 
            />
          </div>

          {paginatedCars.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {paginatedCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
              
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <svg
                  className="w-10 h-10 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">No cars found</h3>
              <p className="text-gray-600 mb-6 text-center max-w-md">
                Try adjusting your search or filters to find what you&apos;re looking for.
              </p>
              <button 
                onClick={resetFilters}
                className="px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
