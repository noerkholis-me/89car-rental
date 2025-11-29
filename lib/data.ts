export interface Car {
  id: string;
  year: number;
  make: string;
  model: string;
  fullName: string;
  image: string;
  brandLogo: string;
  bodyType: string;
  engine: string;
  transmission: string;
  interiorColors: string[];
  exteriorColors: string[];
  seats: number;
  pricePerDay: number;
  location: string;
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
    brandLogo: "toyota",
    bodyType: "MPV",
    engine: "1.5L DOHC VVT-i",
    transmission: "CVT",
    interiorColors: ["#000000", "#8B4513", "#808080"],
    exteriorColors: ["#1E3A8A", "#000000", "#FFFFFF", "#DC2626", "#F59E0B"],
    seats: 7,
    pricePerDay: 450000,
    location: "Jakarta",
  },
  {
    id: "2",
    year: 2023,
    make: "Honda",
    model: "HR-V Turbo",
    fullName: "2023 Honda HR-V Turbo",
    image: "/cars/honda-hrv-turbo.jpg",
    brandLogo: "honda",
    bodyType: "SUV",
    engine: "1.5L Turbo VTEC",
    transmission: "CVT",
    interiorColors: ["#000000", "#8B4513"],
    exteriorColors: ["#FFFFFF", "#000000", "#1E40AF", "#DC2626"],
    seats: 5,
    pricePerDay: 650000,
    location: "Bali",
  },
  {
    id: "3",
    year: 2023,
    make: "Daihatsu",
    model: "Xenia",
    fullName: "2023 Daihatsu Xenia",
    image: "/cars/daihatsu-xenia.jpg",
    brandLogo: "daihatsu",
    bodyType: "MPV",
    engine: "1.3L DOHC VVT-i",
    transmission: "Manual 5-Speed",
    interiorColors: ["#000000", "#808080"],
    exteriorColors: ["#1E3A8A", "#000000", "#FFFFFF"],
    seats: 7,
    pricePerDay: 350000,
    location: "Bandung",
  },
  {
    id: "4",
    year: 2022,
    make: "Suzuki",
    model: "Ertiga",
    fullName: "2022 Suzuki Ertiga",
    image: "/cars/suzuki-ertiga.jpg",
    brandLogo: "suzuki",
    bodyType: "MPV",
    engine: "1.5L DOHC",
    transmission: "Manual 5-Speed",
    interiorColors: ["#000000", "#8B4513"],
    exteriorColors: ["#DC2626", "#000000", "#FFFFFF"],
    seats: 7,
    pricePerDay: 400000,
    location: "Surabaya",
  },
  {
    id: "5",
    year: 2023,
    make: "Mitsubishi",
    model: "Xpander Cross",
    fullName: "2023 Mitsubishi Xpander Cross",
    image: "/cars/mitsubishi-xpander-cross.jpg",
    brandLogo: "mitsubishi",
    bodyType: "SUV",
    engine: "1.5L MIVEC",
    transmission: "CVT",
    interiorColors: ["#000000", "#8B4513"],
    exteriorColors: ["#1E40AF", "#F59E0B", "#000000"],
    seats: 7,
    pricePerDay: 550000,
    location: "Yogyakarta",
  },
  {
    id: "6",
    year: 2023,
    make: "Wuling",
    model: "Almaz RS",
    fullName: "2023 Wuling Almaz RS",
    image: "/cars/wuling-almaz-rs.jpg",
    brandLogo: "wuling",
    bodyType: "SUV",
    engine: "1.5L Turbo",
    transmission: "CVT",
    interiorColors: ["#000000", "#8B4513"],
    exteriorColors: ["#FFFFFF", "#000000", "#1E3A8A"],
    seats: 7,
    pricePerDay: 600000,
    location: "Jakarta",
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

