'use client';
import { UserPlus, ShoppingBag, CheckCircle, Sparkles } from 'lucide-react';

export const Steps = () => {
  const steps = [
    {
      id: '01',
      title: 'Create Account',
      desc: 'Join our elite community and set up your secure private profile.',
      icon: <UserPlus size={24} />,
    },
    {
      id: '02',
      title: 'Select Masterpiece',
      desc: 'Browse our curated catalog and choose the items that define you.',
      icon: <ShoppingBag size={24} />,
    },
    {
      id: '03',
      title: 'Global Delivery',
      desc: 'Experience white-glove delivery directly to your doorstep.',
      icon: <CheckCircle size={24} />,
    },
  ];

  return (
    <section className="py-24 bg-emerald-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Sparkles size={16} className="text-amber-500" />
            <span className="text-amber-500 font-bold tracking-[0.4em] uppercase text-[10px]">
              The Process
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
            How It <span className="italic text-amber-500">Works</span>
          </h2>
        </div>

        {/* Steps Container */}
        <div className="relative flex flex-col md:flex-row justify-between gap-12 md:gap-4">
          {/* Connecting Line (Desktop Only) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-emerald-800/50 z-0"></div>

          {steps.map((step, index) => (
            <div
              key={index}
              className="flex-1 flex flex-col items-center text-center relative z-10 group"
            >
              {/* Step Number Badge */}
              <div className="absolute -top-6 text-amber-500/10 font-black text-7xl font-serif group-hover:text-amber-500/20 transition-colors duration-500">
                {step.id}
              </div>

              {/* Icon Circle */}
              <div className="w-24 h-24 bg-emerald-950 border-2 border-emerald-800 text-amber-500 rounded-full flex items-center justify-center mb-8 group-hover:border-amber-500 transition-all duration-500 shadow-2xl relative">
                <div className="absolute inset-2 border border-emerald-800 rounded-full group-hover:border-amber-500/30"></div>
                {step.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-white font-serif font-bold text-xl mb-3 tracking-wide group-hover:text-amber-500 transition-colors">
                {step.title}
              </h3>
              <p className="text-emerald-100/50 text-sm italic font-light max-w-[200px] leading-relaxed">
                "{step.desc}"
              </p>

              {/* Small Gold Dot for connection */}
              <div className="hidden md:block absolute top-12 -right-2 w-1 h-1 bg-amber-500 rounded-full shadow-[0_0_10px_rgba(245,158,11,1)]"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
