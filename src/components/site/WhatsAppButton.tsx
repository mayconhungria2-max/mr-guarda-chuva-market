import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/store-config";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Olá! Vim pelo site da Mr Guarda Chuva e quero tirar uma dúvida.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed bottom-20 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-soft transition-transform hover:scale-105 md:bottom-6 md:right-6 md:h-14 md:w-14"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
