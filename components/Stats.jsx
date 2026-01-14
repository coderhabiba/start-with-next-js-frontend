'use client';

export const Stats = () => {
  const statData = [
    { label: 'Happy Collectors', value: '50K+' },
    { label: 'Global Brands', value: '120+' },
    { label: 'Expert Support', value: '24/7' },
    { label: 'Security Rating', value: '100%' },
  ];

  return (
    <section className="py-20 bg-emerald-950 relative overflow-hidden">
      {/* Subtle Divider Lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-800 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-800 to-transparent"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {statData.map((item, index) => (
            <div key={index} className="text-center group relative">
              {/* Animated Background Number (Visual only) */}
              <div className="absolute inset-0 flex items-center justify-center -top-4 opacity-[0.03] text-7xl font-black text-amber-500 pointer-events-none group-hover:opacity-[0.07] transition-opacity duration-500">
                {index + 1}
              </div>

              <div className="relative">
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-amber-500 mb-3 tracking-tighter">
                  {item.value}
                </h3>
                <div className="h-[2px] w-8 bg-emerald-800 mx-auto mb-4 group-hover:w-16 group-hover:bg-amber-500 transition-all duration-500"></div>
                <p className="text-emerald-100/50 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] group-hover:text-emerald-100 transition-colors">
                  {item.label}
                </p>
              </div>

              {/* Decorative side border for desktop */}
              {index !== statData.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 right-0 -translate-y-1/2 w-[1px] h-12 bg-emerald-900/50"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
