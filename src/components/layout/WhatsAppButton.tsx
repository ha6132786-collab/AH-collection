import { whatsappLink } from "@/lib/config";
import { WhatsAppIcon } from "@/components/ui/Icons";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Assalam o Alaikum! I would like to know more about your collection.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-white bg-black text-white shadow-lg transition-transform duration-200 hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}