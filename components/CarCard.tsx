"use client";

import Image from "next/image";
import { Car } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow py-0">
      <div className="relative w-full h-50 md:h-72 lg:h-75 bg-gray-200">
        <Image
          src={car.image}
          alt={car.fullName}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardContent className="p-4 md:p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-lg md:text-xl font-semibold text-black mb-1">
              {car.fullName}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span className="font-medium">{car.make}</span>
              <span>•</span>
              <span>Tahun {car.year}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-4 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <span className="font-medium">Tipe body:</span>
            <span>{car.bodyType}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Mesin:</span>
            <span>{car.engine}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Transmisi:</span>
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Warna interior & eksterior:</span>
            <div className="flex gap-1">
              {[...car.interiorColors, ...car.exteriorColors].map(
                (color, idx) => (
                  <div
                    key={idx}
                    className="w-4 h-4 rounded-full border border-gray-300"
                    style={{ backgroundColor: color }}
                  />
                )
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-medium">Kursi:</span>
            <span>{car.seats}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <p className="text-2xl font-bold text-black">
              {formatPrice(car.pricePerDay)}
            </p>
            <p className="text-xs text-gray-500">per hari</p>
          </div>
          {/* <Button className="bg-black text-white hover:bg-gray-800">
            Sewa Sekarang
          </Button> */}
        </div>
      </CardContent>
    </Card>
  );
}
