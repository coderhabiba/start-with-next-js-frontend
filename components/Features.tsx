'use client';

import { Truck, ShieldCheck, RotateCcw, Zap } from 'lucide-react';

export const Features = () => {
  const featureList = [
    {
      title: 'Fast Shipping',
      desc: 'Swift and handled with care. Your luxury items arrive in pristine condition, worldwide.',
      icon: <Truck size={28} />,
    },
    {
      title: 'Secure Checkout',
      desc: 'Advanced encryption for your peace of mind. Every transaction is guarded with elite security.',
      icon: <ShieldCheck size={28} />,
    },
    {
      title: 'Easy Returns',
      desc: 'Not satisfied? Our seamless 30-day return policy ensures your investment is always protected.',
      icon: <RotateCcw size={28} />,
    },
  ];

  return (
    <section className="bg-emerald-950 py-24 relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Zap size={14} className="text-amber-500 fill-amber-500" />
            <span className="text-amber-500 font-bold tracking-[0.4em] uppercase text-[10px]">
              Excellence
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
            Why Choose <span className="italic text-amber-500">Emerald</span>
          </h2>
          <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-6"></div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {featureList.map((item, index) => (
            <div
              key={index}
              className="group p-10 bg-emerald-900/10 backdrop-blur-md border border-emerald-800/50 rounded-sm hover:border-amber-500/40 transition-all duration-500 relative overflow-hidden"
            >
              {/* Subtle Card Glow on Hover */}
              <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/[0.02] transition-colors"></div>

              {/* Icon Container */}
              <div className="w-16 h-16 bg-emerald-950 border border-emerald-800 text-amber-500 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.2)] transition-all duration-500">
                {item.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-white font-serif font-bold text-xl mb-4 tracking-wide group-hover:text-amber-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-emerald-100/60 leading-relaxed text-sm font-light italic">
                "{item.desc}"
              </p>

              {/* Bottom Decorative Line */}
              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-amber-500 group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
