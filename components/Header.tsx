"use client";

import Link from "next/link";
import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-black">89Cars</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8 md:space-x-5">
          <Link
            href="/cars"
            className="text-sm font-bold text-gray-700 hover:text-black transition-colors"
          >
            Semua Mobil
          </Link>
          <Link
            href="/services"
            className="text-sm font-bold text-gray-700 hover:text-black transition-colors"
          >
            Layanan Kami
          </Link>
          <Link
            href="/reviews"
            className="text-sm font-bold text-gray-700 hover:text-black transition-colors"
          >
            Ulasan
          </Link>
          <Link
            href="/contact"
            className="text-sm font-bold text-gray-700 hover:text-black transition-colors"
          >
            Hubungi Kami
          </Link>
          <Link
            href="/pages"
            className="text-sm font-bold text-gray-700 hover:text-black transition-colors"
          >
            Semua Halaman
          </Link>
        </nav>

        {/* Right Icons */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
