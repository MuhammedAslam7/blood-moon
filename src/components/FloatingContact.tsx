// FloatingContact.jsx — Fixed bottom-right WhatsApp and call buttons

import { MessageCircle, Phone } from "lucide-react";

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">

      {/* WhatsApp button */}
      <a
        href="https://wa.me/917994401151"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-12 h-12 rounded-full text-white shadow-lg transition-transform duration-200 hover:scale-110"
        style={{ background: '#25D366' }}
        title="WhatsApp"
      >
        <MessageCircle size={22} />
      </a>

      {/* Call button */}
      <a
        href="tel:+917994401151"
        className="flex items-center justify-center w-12 h-12 rounded-full text-white shadow-lg transition-transform duration-200 hover:scale-110"
        style={{ background: '#222' }}
        title="Call Us"
      >
        <Phone size={22} />
      </a>
    </div>
  );
}