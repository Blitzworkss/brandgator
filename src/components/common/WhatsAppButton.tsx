import { buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "./Button";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: "primary" | "outline" | "dark-outline" | "whatsapp";
  className?: string;
}

export function WhatsAppButton({
  label = "Start a Conversation on WhatsApp",
  message = "Hi BrandGator, I would like to discuss a marketing requirement for our brand.",
  variant = "primary",
  className,
}: WhatsAppButtonProps) {
  return (
    <Button
      href={buildWhatsAppUrl(message)}
      external
      variant={variant}
      className={className}
    >
      {label}
    </Button>
  );
}
