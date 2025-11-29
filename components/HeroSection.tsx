"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="container mx-auto px-4 md:px-6 py-12 md:py-16">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
          Mobil untuk Disewakan
        </h1>
        <p className="text-lg md:text-xl text-gray-600">
          Jelajahi mobil yang tersedia di berbagai lokasi
        </p>
      </div>

      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-8">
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
    </section>
  );
}

