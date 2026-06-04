import { HeartPulse, Mail, Phone, MapPin, Heart } from "lucide-react";

const links = {
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Our Mission", href: "#about" },
    { label: "Contact Us", href: "#contact" },
  ],
  Products: [
    { label: "Medical Equipment", href: "#products" },
    { label: "Furniture & Beds", href: "#products" },
    { label: "Surgical Instruments", href: "#products" },
    { label: "All Categories", href: "#products" },
  ],
  "Quick Links": [
    { label: "Get a Quote", href: "#contact" },
    { label: "Our Clients", href: "#clients" },
    { label: "Testimonials", href: "#testimonials" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-md">
                <HeartPulse size={20} className="text-white" />
              </div>
              <div className="leading-tight">
                <span className="block font-bold text-white text-sm tracking-wide">Aditya Medical</span>
                <span className="block text-[10px] text-sky-400 font-medium tracking-widest uppercase">Supplies</span>
              </div>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              Your single trusted partner for every hospital supply. From beds to bulbs — one source, every supply.
            </p>
            <div className="space-y-2.5">
              <a href="tel:+919876543210" className="flex items-center gap-2.5 text-sm hover:text-sky-400 transition-colors">
                <Phone size={14} className="text-sky-500 shrink-0" />
                +91 98765 43210
              </a>
              <a href="mailto:info@adityamedicalsupplies.com" className="flex items-center gap-2.5 text-sm hover:text-sky-400 transition-colors">
                <Mail size={14} className="text-sky-500 shrink-0" />
                info@adityamedicalsupplies.com
              </a>
              <span className="flex items-start gap-2.5 text-sm">
                <MapPin size={14} className="text-sky-500 shrink-0 mt-0.5" />
                Loni, Ahmednagar, Maharashtra – 413736
              </span>
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">{group}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="text-sm hover:text-sky-400 transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Aditya Medical Supplies. All rights reserved. GST Registered.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={12} className="text-red-400 fill-red-400" /> for India's hospitals
          </p>
        </div>
      </div>
    </footer>
  );
}
