import { Car } from "./data";
import { ADMIN_WHATSAPP, BUSINESS_NAME } from "./config";

/**
 * Generates a WhatsApp deep link with pre-filled message
 * @param car - Car object to include in the message
 * @param customMessage - Optional custom message to override default
 * @returns WhatsApp link URL
 */
export function generateWhatsAppLink(
  car: Car,
  customMessage?: string
): string {
  const message = customMessage || generateBookingMessage(car);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${ADMIN_WHATSAPP}?text=${encodedMessage}`;
}

/**
 * Generates a pre-filled booking inquiry message with car details
 * @param car - Car object
 * @returns Formatted message string
 */
export function generateBookingMessage(car: Car): string {
  return `Halo ${BUSINESS_NAME}! 👋

Saya tertarik untuk menyewa:
  ${car.make} ${car.model} ${car.year}
  Rp ${car.pricePerDay.toLocaleString("id-ID")} / hari
  Lokasi: ${car.location}

Apakah mobil ini tersedia? Terima kasih!`;
}

/**
 * Generates a general contact message (for footer/contact section)
 * @param subject - Optional subject of inquiry
 * @returns Formatted message string
 */
export function generateContactMessage(subject?: string): string {
  const greeting = `Halo ${BUSINESS_NAME}! 👋\n\n`;
  
  if (subject) {
    return `${greeting}Saya ingin menanyakan tentang: ${subject}\n\nTerima kasih!`;
  }
  
  return `${greeting}Saya tertarik dengan layanan rental mobil Anda. Bisakah saya mendapatkan informasi lebih lanjut?\n\nTerima kasih!`;
}

/**
 * Generates WhatsApp link for general contact
 * @param subject - Optional subject
 * @returns WhatsApp link URL
 */
export function generateContactWhatsAppLink(subject?: string): string {
  const message = generateContactMessage(subject);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${ADMIN_WHATSAPP}?text=${encodedMessage}`;
}
