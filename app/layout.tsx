import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Option 1: Inter - Clean, professional, excellent readability (CURRENT)
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "89-Cars - Sewa Mobil Terpercaya di Indonesia",
  description:
    "Jelajahi mobil yang tersedia untuk disewakan di berbagai lokasi di Indonesia. Pilihan mobil terbaik dengan harga terjangkau.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
