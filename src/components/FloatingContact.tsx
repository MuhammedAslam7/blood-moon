import { Phone, MessageCircle } from "lucide-react";

export default function FloatingContact() {
  return (
    <div className="fixed right-5 bottom-10 flex flex-col gap-4 z-50">
      
      {/* WhatsApp */}
      <a
        href="https://wa.me/917994401151"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition duration-300"
      >
        <MessageCircle size={24} />
      </a>

      {/* Call */}
      <a
        href="tel:+917994401151"
        className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition duration-300"
      >
        <Phone size={24} />
      </a>

    </div>
  );
}
