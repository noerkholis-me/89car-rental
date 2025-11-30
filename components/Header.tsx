"use client";

import Link from "next/link";
import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from 'next/image';


const navs = [
  { href: "/cars", label: "Semua Mobil" },
  { href: "/services", label: "Layanan Kami" },
  { href: "/reviews", label: "Ulasan" },
  { href: "/contact", label: "Hubungi Kami" },
  { href: "/pages", label: "Semua Halaman" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center space-x-2">
        {/* Logo */}
        <Image
          src="/89car-logo.jpg"
          alt="Logo"
          width={50}
          height={50}
          className="mr-2 rounded-3xl"
        />
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold text-black">89Cars</span>
        </Link>

        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8 md:space-x-5">
          {navs.map((nav) => (
            <Link
              key={nav.href}
              href="/"
              className="text-sm font-bold text-gray-700 hover:text-black transition-colors"
            >
              {nav.label}
            </Link>
          ))}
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
