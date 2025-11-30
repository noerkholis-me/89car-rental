"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import { cars } from "@/lib/data";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, MapPin, Gauge, Fuel, Settings, Calendar, Check } from "lucide-react";

export default function CarDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const car = cars.find((c) => c.id === id);
  
  if (!car) {
    notFound();
  }

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const carImages = car.images || [car.image];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 md:px-6 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link
              href="/"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
            <ChevronLeft className="w-4 h-4 text-gray-400 rotate-180" />
            <Link
              href="/"
              className="text-gray-600 hover:text-blue-600 transition-colors"
            >
              Cars
            </Link>
            <ChevronLeft className="w-4 h-4 text-gray-400 rotate-180" />
            <span className="text-gray-900 font-medium">
              {car.make} {car.model}
            </span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className=''>
              <CardContent className="">
                {/* Main Image */}
                <div className="relative h-[400px] md:h-[500px] bg-gray-100">
                  <Image
                    src={carImages[selectedImageIndex]}
                    alt={car.fullName}
                    fill
                    className="object-cover rounded-2xl"
                    priority
                  />
                  {car.tag && (
                    <span
                      className={`absolute top-4 left-4 ${car.tagColor} text-white px-4 py-2 rounded-full text-sm font-medium z-10`}
                    >
                      {car.tag}
                    </span>
                  )}
                </div>

                {/* Thumbnail Gallery */}
                {carImages.length > 1 && (
                  <div className="p-4 grid grid-cols-4 gap-2">
                    {carImages.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImageIndex(index)}
                        className={`relative h-20 rounded-lg overflow-hidden border-2 transition-all ${
                          selectedImageIndex === index
                            ? "border-blue-500"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <Image
                          src={img}
                          alt={`${car.fullName} view ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Specifications */}
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">Specifications</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Year</p>
                      <p className="font-semibold">{car.year}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Settings className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Transmission</p>
                      <p className="font-semibold">{car.transmission || "Manual"}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Fuel className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Fuel Type</p>
                      <p className="font-semibold">{car.fuelType}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Gauge className="w-5 h-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Mileage</p>
                      <p className="font-semibold">{car.miles} Miles</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-gray-500 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    <div>
                      <p className="text-sm text-gray-500">Seats</p>
                      <p className="font-semibold">{car.seats} Persons</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-gray-500 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                    <div>
                      <p className="text-sm text-gray-500">Body Type</p>
                      <p className="font-semibold">{car.bodyType}</p>
                    </div>
                  </div>
                  <div className="col-span-2 md:col-span-3 flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-gray-500 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                    <div>
                      <p className="text-sm text-gray-500">Engine</p>
                      <p className="font-semibold">{car.engine}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            {car.features && car.features.length > 0 && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">Features</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {car.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-green-500 shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Description */}
            {car.description && (
              <Card>
                <CardContent className="p-6">
                  <h2 className="text-2xl font-bold mb-4">About This Car</h2>
                  <p className="text-gray-700 leading-relaxed">{car.description}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardContent className="p-6">
                <div className="mb-4">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">
                    {car.make} {car.model}
                  </h1>
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span>{car.location}</span>
                  </div>
                </div>

                <div className="border-t border-b py-4 mb-4">
                  <div className="mb-2">
                    <span className="text-3xl font-bold text-gray-900">
                      Rp {car.pricePerDay.toLocaleString("id-ID")}
                    </span>
                    <span className="text-gray-500"> / day</span>
                  </div>
                  {car.weeklyRate && (
                    <p className="text-sm text-gray-600">
                      Weekly: Rp {car.weeklyRate.toLocaleString("id-ID")}
                    </p>
                  )}
                  {car.monthlyRate && (
                    <p className="text-sm text-gray-600">
                      Monthly: Rp {car.monthlyRate.toLocaleString("id-ID")}
                    </p>
                  )}
                </div>

                {car.availability !== false && (
                  <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-700 font-medium flex items-center gap-2">
                      <Check className="w-4 h-4" />
                      Available for Booking
                    </p>
                  </div>
                )}

                <WhatsAppButton car={car} variant="primary" className="w-full text-lg py-6">
                  Book via WhatsApp
                </WhatsAppButton>

                <p className="text-xs text-gray-500 mt-4 text-center">
                  Click to chat with us on WhatsApp and confirm availability
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
