"use client";

import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const quickLinks = ["Vehicle Discovery", "Cost Estimator", "Membership", "About"];

  return (
    <footer className="bg-black text-white py-12 px-6 border-t border-gray-800">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Company Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex flex-col items-center text-white text-2xl font-bold tracking-widest">
              <span>K</span>
              <span>A</span>
            </div>
            <div className="h-10 w-px bg-gray-600"></div>
            <span className="tracking-wider text-lg font-semibold">KAITO AUTO PK</span>
          </div>
          <p className="text-gray-400 text-sm">
            Your trusted partner for premium Japanese vehicle imports and auctions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-4 font-semibold">Quick Links</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link}>
                <a
                  href={`/${link.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-gray-400 hover:text-red-500 transition-colors text-sm"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="mb-4 font-semibold">Contact</h4>
          <ul className="space-y-3">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-red-500" />
              <span className="text-gray-400 text-sm">+92 XXX XXXXXXX</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-red-500" />
              <span className="text-gray-400 text-sm">info@kaitoautopk.com</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-red-500" />
              <span className="text-gray-400 text-sm">Karachi, Pakistan</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="mb-4 font-semibold">Follow Us</h4>
          <div className="flex gap-4">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 bg-white/5 hover:bg-red-600 border border-white/10 hover:border-red-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-[0_0_15px_rgba(229,9,20,0.3)]"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800 pt-8 text-center">
        <p className="text-gray-400 text-sm">
          © 2025 Kaito Auto PK. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
