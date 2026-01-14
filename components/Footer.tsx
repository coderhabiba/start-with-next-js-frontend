'use client';

import Link from 'next/link';
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-emerald-950 border-t border-emerald-900 pt-20 pb-10 px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Identity */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-amber-500 flex items-center justify-center rounded-sm group-hover:rotate-12 transition-transform">
                <Sparkles size={24} className="text-emerald-950" />
              </div>
              <span className="text-2xl font-serif font-bold text-white tracking-widest uppercase">
                Emerald<span className="text-amber-500">.</span>
              </span>
            </Link>
            <p className="text-emerald-100/50 text-sm italic leading-relaxed max-w-xs">
              "Redefining luxury through curated masterpieces and unparalleled
              craftsmanship since 2025."
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, index) => (
                <Link
                  key={index}
                  href="#"
                  className="w-9 h-9 border border-emerald-800 flex items-center justify-center text-emerald-400 hover:text-amber-500 hover:border-amber-500 transition-all duration-300"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6 tracking-wide">
              Collections
            </h4>
            <ul className="space-y-4">
              {[
                'New Arrivals',
                'Premium Watches',
                'Art & Decor',
                'Gems & Jewelry',
              ].map(link => (
                <li key={link}>
                  <Link
                    href="/items"
                    className="text-emerald-100/40 text-sm hover:text-amber-500 transition-colors flex items-center gap-2 group"
                  >
                    <div className="w-1 h-[1px] bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-serif font-bold text-lg mb-6 tracking-wide">
              The Vault
            </h4>
            <ul className="space-y-4">
              {[
                'Our Story',
                'Membership',
                'Privacy Policy',
                'Terms of Service',
              ].map(link => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-emerald-100/40 text-sm hover:text-amber-500 transition-colors flex items-center gap-2 group"
                  >
                    <div className="w-1 h-[1px] bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="space-y-6">
            <h4 className="text-white font-serif font-bold text-lg mb-6 tracking-wide">
              Inquiries
            </h4>
            <div className="space-y-4 text-emerald-100/60 text-sm italic">
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-amber-500" />{' '}
                concierge@lumina.com
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-amber-500" /> +880 1234 567 890
              </div>
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-amber-500" /> 71 Gulshan Ave,
                Dhaka
              </div>
            </div>

            {/* Minimalist Newsletter */}
            <div className="pt-4">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter email for updates"
                  className="w-full bg-emerald-900/30 border border-emerald-800 py-3 px-4 text-xs text-white focus:outline-none focus:border-amber-500 transition-all"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-amber-500 hover:text-white transition-colors">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-emerald-900 pt-8 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-emerald-100/30 text-[10px] uppercase tracking-[0.3em]">
            © {currentYear} Emerald International. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-emerald-100/20 text-[10px] uppercase font-bold tracking-widest">
              Secured by Emerald Cryptography
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
