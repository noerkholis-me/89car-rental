export interface Car {
  id: string;
  year: number;
  make: string;
  model: string;
  fullName: string;
  image: string;
  images?: string[];
  brandLogo: string;
  bodyType: string;
  engine: string;
  transmission?: string;
  interiorColors: string[];
  exteriorColors: string[];
  seats: number;
  pricePerDay: number;
  weeklyRate?: number;
  monthlyRate?: number;
  location: string;
  miles: number;
  fuelType: string;
  tag?: string;
  tagColor?: string;
  features?: string[];
  description?: string;
  availability?: boolean;
}

export const cities: Array<{
  id: string;
  name: string;
  coordinates: [number, number];
}> = [
  { id: "jakarta", name: "Jakarta", coordinates: [-6.2088, 106.8456] },
  { id: "bali", name: "Bali", coordinates: [-8.4095, 115.1889] },
  { id: "bandung", name: "Bandung", coordinates: [-6.9175, 107.6191] },
  { id: "surabaya", name: "Surabaya", coordinates: [-7.2575, 112.7521] },
  { id: "yogyakarta", name: "Yogyakarta", coordinates: [-7.7956, 110.3695] },
];

export const cars: Car[] = [
  {
    id: "1",
    year: 2023,
    make: "Toyota",
    model: "Avanza Veloz",
    fullName: "2023 Toyota Avanza Veloz",
    image: "/cars/toyota-avanza-veloz.jpg",
    images: [
      "/cars/honda-hrv-turbo.jpg",
      "/cars/toyota-avanza-veloz.jpg",
      "/cars/honda-hrv-turbo.jpg",
      "/cars/toyota-avanza-veloz.jpg",
    ],
    brandLogo: "toyota",
    bodyType: "MPV",
    engine: "1.5L DOHC VVT-i",
    transmission: "CVT",
    interiorColors: ["#000000", "#8B4513", "#808080"],
    exteriorColors: ["#1E3A8A", "#000000", "#FFFFFF", "#DC2626", "#F59E0B"],
    seats: 7,
    pricePerDay: 450000,
    weeklyRate: 2800000,
    monthlyRate: 10000000,
    location: "Jakarta",
    miles: 20,
    fuelType: "Petrol",
    tag: "Great Price",
    tagColor: "bg-green-500",
    features: [
      "Air Conditioning",
      "Bluetooth Audio",
      "USB Charging Ports",
      "Airbags",
      "ABS Brakes",
      "Power Steering",
      "Electric Windows",
      "Spacious 7 Seater",
    ],
    description:
      "Perfect family MPV with excellent fuel efficiency and spacious interior. Ideal for city driving and family trips.",
    availability: true,
  },
  {
    id: "2",
    year: 2023,
    make: "Honda",
    model: "HR-V Turbo",
    fullName: "2023 Honda HR-V Turbo",
    image: "/cars/honda-hrv-turbo.jpg",
    images: [
      "/cars/honda-hrv-turbo.jpg",
      "/cars/honda-hrv-turbo.jpg",
      "/cars/honda-hrv-turbo.jpg",
      "/cars/honda-hrv-turbo.jpg",
    ],
    brandLogo: "honda",
    bodyType: "SUV",
    engine: "1.5L Turbo VTEC",
    transmission: "CVT",
    interiorColors: ["#000000", "#8B4513"],
    exteriorColors: ["#FFFFFF", "#000000", "#1E40AF", "#DC2626"],
    seats: 5,
    pricePerDay: 650000,
    weeklyRate: 4200000,
    monthlyRate: 16000000,
    location: "Bali",
    miles: 50,
    fuelType: "Petrol",
    tag: "Low Mileage",
    tagColor: "bg-blue-500",
    features: [
      "Turbocharged Engine",
      "Premium Sound System",
      "Cruise Control",
      "Leather Seats",
      "Sunroof",
      "Smart Key Entry",
      "Reverse Camera",
      "Lane Assist",
    ],
    description:
      "Sporty and efficient SUV with turbocharged power. Perfect for adventurous trips with modern safety features.",
    availability: true,
  },
  {
    id: "3",
    year: 2023,
    make: "Daihatsu",
    model: "Xenia",
    fullName: "2023 Daihatsu Xenia",
    image: "/cars/daihatsu-xenia.jpg",
    images: [
      "/cars/daihatsu-xenia.jpg",
      "/cars/daihatsu-xenia.jpg",
      "/cars/daihatsu-xenia.jpg",
    ],
    brandLogo: "daihatsu",
    bodyType: "MPV",
    engine: "1.3L DOHC VVT-i",
    transmission: "Manual 5-Speed",
    interiorColors: ["#000000", "#808080"],
    exteriorColors: ["#1E3A8A", "#000000", "#FFFFFF"],
    seats: 7,
    pricePerDay: 350000,
    weeklyRate: 2200000,
    monthlyRate: 8000000,
    location: "Bandung",
    miles: 35,
    fuelType: "Petrol",
    features: [
      "Air Conditioning",
      "Power Steering",
      "Central Locking",
      "Electric Side Mirrors",
      "Rear Parking Sensors",
      "Comfortable 7 Seater",
    ],
    description:
      "Affordable and reliable family MPV. Great fuel economy and easy to drive, perfect for daily commute and family outings.",
    availability: true,
  },
  {
    id: "4",
    year: 2022,
    make: "Suzuki",
    model: "Ertiga",
    fullName: "2022 Suzuki Ertiga",
    image: "/cars/suzuki-ertiga.jpg",
    images: [
      "/cars/suzuki-ertiga.jpg",
      "/cars/suzuki-ertiga.jpg",
      "/cars/suzuki-ertiga.jpg",
    ],
    brandLogo: "suzuki",
    bodyType: "MPV",
    engine: "1.5L DOHC",
    transmission: "Automatic 4-Speed",
    interiorColors: ["#000000", "#8B4513"],
    exteriorColors: ["#DC2626", "#000000", "#FFFFFF"],
    seats: 7,
    pricePerDay: 400000,
    weeklyRate: 2500000,
    monthlyRate: 9000000,
    location: "Surabaya",
    miles: 40,
    fuelType: "Petrol",
    features: [
      "Air Conditioning",
      "Touchscreen Audio",
      "USB & AUX Input",
      "Dual Airbags",
      "ABS & EBD",
      "Fog Lamps",
      "Alloy Wheels",
    ],
    description:
      "Spacious and economical MPV with modern features. Ideal for families who value comfort and practicality.",
    availability: true,
  },
  {
    id: "5",
    year: 2023,
    make: "Mitsubishi",
    model: "Xpander Cross",
    fullName: "2023 Mitsubishi Xpander Cross",
    image: "/cars/mitsubishi-xpander-cross.jpg",
    images: [
      "/cars/mitsubishi-xpander-cross.jpg",
      "/cars/mitsubishi-xpander-cross.jpg",
      "/cars/mitsubishi-xpander-cross.jpg",
    ],
    brandLogo: "mitsubishi",
    bodyType: "SUV",
    engine: "1.5L MIVEC",
    transmission: "CVT",
    interiorColors: ["#000000", "#8B4513"],
    exteriorColors: ["#1E40AF", "#F59E0B", "#000000"],
    seats: 7,
    pricePerDay: 550000,
    weeklyRate: 3500000,
    monthlyRate: 13000000,
    location: "Yogyakarta",
    miles: 30,
    fuelType: "Petrol",
    features: [
      "Advanced Safety Package",
      "Hill Start Assist",
      "Paddle Shifters",
      "LED Headlights",
      "18-inch Alloy Wheels",
      "Roof Rails",
      "Multi-function Steering",
      "Climate Control",
    ],
    description:
      "Rugged and stylish crossover SUV. Perfect for both city driving and weekend adventures with enhanced ground clearance.",
    availability: true,
  },
  {
    id: "6",
    year: 2023,
    make: "Wuling",
    model: "Almaz RS",
    fullName: "2023 Wuling Almaz RS",
    image: "/cars/wuling-almaz-rs.jpg",
    images: [
      "/cars/wuling-almaz-rs.jpg",
      "/cars/wuling-almaz-rs.jpg",
      "/cars/wuling-almaz-rs.jpg",
    ],
    brandLogo: "wuling",
    bodyType: "SUV",
    engine: "1.5L Turbo",
    transmission: "CVT",
    interiorColors: ["#000000", "#8B4513"],
    exteriorColors: ["#FFFFFF", "#000000", "#1E3A8A"],
    seats: 7,
    pricePerDay: 600000,
    weeklyRate: 3800000,
    monthlyRate: 14500000,
    location: "Jakarta",
    miles: 25,
    fuelType: "Petrol",
    tag: "Premium",
    tagColor: "bg-purple-500",
    features: [
      "Panoramic Sunroof",
      "Ventilated Front Seats",
      "Wireless Charging",
      "360-degree Camera",
      "ADAS Level 2",
      "Premium Audio System",
      "Ambient Lighting",
      "Connected Car Features",
    ],
    description:
      "Premium 7-seater SUV with advanced technology and luxurious interior. Best-in-class features for discerning customers.",
    availability: true,
  },
];

export const mapPointsOfInterest: Array<{
  name: string;
  coordinates: [number, number];
  type: string;
}> = [
  {
    name: "Monumen Nasional",
    coordinates: [-6.1754, 106.8272],
    type: "landmark",
  },
  {
    name: "Taman Mini Indonesia Indah",
    coordinates: [-6.3024, 106.8951],
    type: "attraction",
  },
  {
    name: "Bandara Soekarno-Hatta",
    coordinates: [-6.1256, 106.6558],
    type: "airport",
  },
  {
    name: "Mall Grand Indonesia",
    coordinates: [-6.1944, 106.8229],
    type: "shopping",
  },
  {
    name: "Stasiun Gambir",
    coordinates: [-6.1751, 106.8294],
    type: "transport",
  },
];
