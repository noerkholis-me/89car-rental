"use client";

import Link from "next/link";
import { Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Logo and Address */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">bydrive</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Jl. Sudirman No. 123, Jakarta Pusat, DKI Jakarta, 10220, Indonesia
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            <p className="text-gray-500 text-xs mt-6">
              © 2024 Semua hak dilindungi
            </p>
          </div>

          {/* Primary Pages */}
          <div>
            <h3 className="font-semibold mb-4">Halaman Utama</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/luxury-cars" className="hover:text-white transition-colors">
                  Sewa Mobil Mewah
                </Link>
              </li>
              <li>
                <Link href="/cars" className="hover:text-white transition-colors">
                  Sewa Mobil
                </Link>
              </li>
              <li>
                <Link href="/dealer" className="hover:text-white transition-colors">
                  Dealer Mobil
                </Link>
              </li>
              <li>
                <Link href="/dealer-multi" className="hover:text-white transition-colors">
                  Dealer Mobil Multi-Merek
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Layanan
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Hubungi Kami
                </Link>
              </li>
              <li>
                <Link href="/coming-soon" className="hover:text-white transition-colors">
                  Segera Hadir
                </Link>
              </li>
            </ul>
          </div>

          {/* Listing */}
          <div>
            <h3 className="font-semibold mb-4">Daftar</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/rental-cars" className="hover:text-white transition-colors">
                  Mobil Rental
                </Link>
              </li>
              <li>
                <Link href="/rental-cars-list" className="hover:text-white transition-colors">
                  Daftar Mobil Rental
                </Link>
              </li>
              <li>
                <Link href="/rental-cars-grid-map" className="hover:text-white transition-colors">
                  Grid Mobil Rental dengan Peta
                </Link>
              </li>
              <li>
                <Link href="/rental-cars-grid-table" className="hover:text-white transition-colors">
                  Grid Mobil Rental dengan Tabel
                </Link>
              </li>
              <li>
                <Link href="/dealer-cars-list" className="hover:text-white transition-colors">
                  Daftar Mobil Dealer
                </Link>
              </li>
              <li>
                <Link href="/dealer-cars-grid" className="hover:text-white transition-colors">
                  Grid Mobil Dealer
                </Link>
              </li>
              <li>
                <Link href="/car-reviews" className="hover:text-white transition-colors">
                  Ulasan Mobil
                </Link>
              </li>
            </ul>
          </div>

          {/* Overview & Details */}
          <div>
            <h3 className="font-semibold mb-4">Ringkasan & Detail</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link href="/rental-car" className="hover:text-white transition-colors">
                  Mobil Rental
                </Link>
              </li>
              <li>
                <Link href="/rental-car-map" className="hover:text-white transition-colors">
                  Mobil Rental dengan Peta
                </Link>
              </li>
              <li>
                <Link href="/rental-car-centered" className="hover:text-white transition-colors">
                  Mobil Rental Terpusat
                </Link>
              </li>
              <li>
                <Link href="/dealer-car" className="hover:text-white transition-colors">
                  Mobil Dealer
                </Link>
              </li>
              <li>
                <Link href="/dealer-car-2col" className="hover:text-white transition-colors">
                  Mobil Dealer 2 Kolom
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

