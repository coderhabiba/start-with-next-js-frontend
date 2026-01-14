'use client';
import { Crown, Gem, ShieldCheck, Globe } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      title: 'Exclusive Membership',
      description:
        'Join our elite circle for early access to limited edition masterpieces and private auctions.',
      icon: <Crown className="w-10 h-10" />,
    },
    {
      title: 'Curated Selection',
      description:
        'Each item in our catalog is hand-picked by world-class experts for its quality and heritage.',
      icon: <Gem className="w-10 h-10" />,
    },
    {
      title: 'Secure Custody',
      description:
        'We provide high-security vault storage and fully insured shipping for your precious investments.',
      icon: <ShieldCheck className="w-10 h-10" />,
    },
    {
      title: 'Global Concierge',
      description:
        'Experience 24/7 dedicated support for bespoke requests and international logistics management.',
      icon: <Globe className="w-10 h-10" />,
    },
  ];

  return (
    <section className="bg-emerald-950 py-24 relative overflow-hidden">
      {/* Decorative Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-amber-500/5 blur-[120px] rounded-full"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h4 className="text-amber-500 font-bold text-xs uppercase tracking-[0.5em] mb-4">
              Bespeak Experience
            </h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
              Elevated Services <br />
              <span className="italic text-amber-500">Beyond Comparison</span>
            </h2>
          </div>
          <p className="text-emerald-100/50 text-sm max-w-sm italic lg:text-right">
            "Providing a seamless transition from desire to possession with our
            world-class service standards."
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-emerald-800/30 border border-emerald-800/50">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-emerald-950 p-10 transition-all duration-500 hover:bg-emerald-900/40 relative overflow-hidden"
            >
              {/* Subtle hover indicator */}
              <div className="absolute top-0 left-0 w-[2px] h-0 bg-amber-500 group-hover:h-full transition-all duration-500"></div>

              <div className="text-amber-500 mb-8 transition-transform duration-500 group-hover:-translate-y-2 group-hover:text-amber-400">
                {service.icon}
              </div>

              <h3 className="text-white font-serif font-bold text-xl mb-4 tracking-wide group-hover:text-amber-500 transition-colors">
                {service.title}
              </h3>

              <p className="text-emerald-200/40 text-sm leading-relaxed font-light transition-colors group-hover:text-emerald-100/70">
                {service.description}
              </p>

              <div className="mt-8 flex items-center gap-2 text-[10px] font-bold text-emerald-700 uppercase tracking-[0.2em] group-hover:text-amber-500 transition-colors cursor-pointer">
                Discover More <span className="text-lg">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
