'use client';

import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export const CTA = () => {
  return (
    <section className="py-24 px-6 bg-emerald-950 relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-amber-500/5 rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-emerald-500/10 rounded-full pointer-events-none"></div>

      <div className="container mx-auto relative z-10">
        <div className="bg-gradient-to-br from-emerald-900/40 to-emerald-950 backdrop-blur-xl border border-amber-500/20 rounded-sm p-12 md:p-20 text-center shadow-2xl relative overflow-hidden group">
          {/* Subtle Glow Effect */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 blur-[60px] group-hover:bg-amber-500/20 transition-all duration-700"></div>

          {/* Header */}
          <div className="flex justify-center items-center gap-2 mb-6 text-amber-500">
            <Sparkles size={20} className="animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.5em]">
              Limited Membership
            </span>
            <Sparkles size={20} className="animate-pulse" />
          </div>

          <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Ready to Begin Your <br />
            <span className="italic text-amber-500">Royal Journey?</span>
          </h2>

          <p className="text-emerald-100/60 mb-12 max-w-xl mx-auto text-lg font-light italic leading-relaxed">
            "Join an elite community of collectors and enthusiasts. Secure your
            access to our most exclusive deals and masterpieces."
          </p>

          {/* Button Action */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <Link
              href="/login"
              className="w-full sm:w-auto bg-amber-500 text-emerald-950 px-12 py-5 rounded-sm font-black uppercase tracking-[0.2em] text-xs hover:bg-amber-600 transition-all shadow-[0_15px_30px_rgba(245,158,11,0.2)] flex items-center justify-center gap-2 group/btn"
            >
              Get Started Now{' '}
              <ArrowRight
                size={18}
                className="group-hover/btn:translate-x-1 transition-transform"
              />
            </Link>

            <p className="text-emerald-500/50 text-[10px] uppercase font-bold tracking-widest">
              No hidden fees • Instant Access
            </p>
          </div>

          {/* Bottom Decoration */}
          <div className="mt-12 pt-8 border-t border-emerald-800/50 flex flex-wrap justify-center gap-8 opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
            <span className="text-white font-serif text-sm tracking-tighter italic">
              Trusted by 5000+ Global Clients
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
