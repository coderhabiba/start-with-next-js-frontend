'use client';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const Hero = () => {
  return (
    <section className="relative h-[100vh] flex flex-col justify-center items-center text-center bg-emerald-950 px-4 overflow-hidden">
      {/* Background Subtle Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]"></div>

      {/* Decorative Line */}
      <div className="flex items-center gap-4 mb-8 animate-fade-in">
        <div className="h-[1px] w-12 bg-amber-500/50"></div>
        <div className="flex items-center gap-2 text-amber-500 tracking-[0.4em] uppercase text-[10px] font-black">
          <Sparkles size={14} /> Estd 2024
        </div>
        <div className="h-[1px] w-12 bg-amber-500/50"></div>
      </div>

      {/* Main Heading */}
      <h1 className="text-6xl md:text-8xl font-serif font-bold mb-8 text-white leading-tight tracking-tight">
        Elevate Your <br />
        <span className="italic text-amber-500 relative">
          Lifestyle
          <svg
            className="absolute -bottom-2 left-0 w-full"
            height="8"
            viewBox="0 0 100 8"
            preserveAspectRatio="none"
          >
            <path
              d="M0 7C25 2 75 2 100 7"
              stroke="#f59e0b"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </span>
      </h1>

      {/* Description */}
      <p className="text-emerald-100/70 text-lg md:text-xl mb-12 max-w-2xl font-light italic leading-relaxed">
        "Experience the art of curated luxury. Our collection is more than
        items; they are masterpieces crafted for the elite."
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-6 items-center">
        <Link
          href="/items"
          className="group relative px-10 py-4 bg-amber-500 text-emerald-950 font-black uppercase tracking-widest text-xs rounded-sm overflow-hidden transition-all shadow-[0_15px_40px_rgba(245,158,11,0.2)] hover:shadow-amber-500/40 active:scale-95"
        >
          <span className="relative z-10 flex items-center gap-2">
            Explore Collection{' '}
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </span>
        </Link>

        <Link
          href="#about"
          className="px-10 py-4 border border-emerald-800 text-white font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-white/5 transition-all"
        >
          Our Story
        </Link>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-16 bg-gradient-to-b from-amber-500 to-transparent"></div>
      </div>
    </section>
  );
};
