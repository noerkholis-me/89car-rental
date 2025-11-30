"use client";

import { MessageCircle } from "lucide-react";
import { Car } from "@/lib/data";
import { generateWhatsAppLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WhatsAppButtonProps {
  car?: Car;
  variant?: "primary" | "secondary" | "icon";
  message?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function WhatsAppButton({
  car,
  variant = "primary",
  message,
  className,
  children,
}: WhatsAppButtonProps) {
  const handleClick = () => {
    if (!car) return;
    const link = generateWhatsAppLink(car, message);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  // Icon-only variant (for car cards)
  if (variant === "icon") {
    return (
      <button
        onClick={handleClick}
        className={cn(
          "flex items-center justify-center w-10 h-10 rounded-full bg-green-500 hover:bg-green-600 text-white transition-colors shadow-md hover:shadow-lg",
          className
        )}
        aria-label="Book via WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
      </button>
    );
  }

  // Primary variant (large CTA button)
  if (variant === "primary") {
    return (
      <Button
        onClick={handleClick}
        className={cn(
          "bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2",
          className
        )}
        size="lg"
      >
        <MessageCircle className="w-5 h-5" />
        {children || "Book via WhatsApp"}
      </Button>
    );
  }

  // Secondary variant (smaller, outline style)
  return (
    <Button
      onClick={handleClick}
      variant="outline"
      className={cn(
        "border-green-500 text-green-600 hover:bg-green-50 flex items-center gap-2",
        className
      )}
    >
      <MessageCircle className="w-4 h-4" />
      {children || "WhatsApp"}
    </Button>
  );
}
