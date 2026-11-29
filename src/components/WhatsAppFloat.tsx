import { whatsappLink } from "@/lib/site";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("Hello G-GAC, I would like to study abroad. Please guide me.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with G-GAC on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-2xl text-white shadow-xl transition-transform hover:scale-105"
    >
      ✆
    </a>
  );
}
