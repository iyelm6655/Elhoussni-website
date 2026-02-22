import { Phone } from 'lucide-react';

export default function FloatingCallButton() {
  return (
    <a
      href="tel:5148399602"
      className="fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-2xl hover:bg-green-700 transition-all duration-300 z-50 hover:scale-110 md:hidden"
      aria-label="Call us"
    >
      <Phone className="h-6 w-6" />
    </a>
  );
}
