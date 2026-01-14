'use client';

import { History, Target, Award } from 'lucide-react';

export const About = () => {
  return (
    <section
      id="about"
      className="bg-emerald-950 py-24 relative overflow-hidden"
    >
      {/* Decorative background element */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 border border-amber-500 rounded-full"></div>
      </div>

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16 relative z-10">
        {/* Left: Image/Visual Section */}
        <div className="flex-1 w-full relative group">
          <div className="absolute -inset-4 border border-amber-500/20 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
          <div className="relative h-[450px] w-full bg-gradient-to-br from-emerald-900 to-emerald-800 rounded-sm overflow-hidden shadow-2xl">
            <img
              src="https://i.ibb.co.com/Q7TgXmwx/sphere-with-trees-trucks.jpg"
              alt="about-img"
            />
            {/* Placeholder for an actual image */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <History size={120} className="text-amber-500" />
            </div>
            <div className="absolute inset-0 bg-emerald-950/20 group-hover:bg-transparent transition-colors duration-500"></div>
          </div>
          {/* Experience Badge */}
          <div className="absolute -bottom-6 -right-6 bg-amber-500 p-6 shadow-xl rounded-sm hidden lg:block">
            <p className="text-emerald-950 font-black text-4xl leading-none">
              05+
            </p>
            <p className="text-emerald-900 text-[10px] font-bold uppercase tracking-widest mt-1">
              Years of Trust
            </p>
          </div>
        </div>

        {/* Right: Content Section */}
        <div className="flex-1 space-y-8">
          <div className="space-y-4">
            <h4 className="text-amber-500 font-bold text-xs uppercase tracking-[0.4em]">
              Our Legacy
            </h4>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
              Crafting Excellence <br />
              <span className="italic text-emerald-400">Since 2020</span>
            </h2>
            <div className="h-1 w-20 bg-amber-500/50"></div>
          </div>

          <p className="text-emerald-100/70 text-lg leading-relaxed font-light italic">
            "Our mission is to bring the finest quality products directly to
            your doorstep. For half a decade, we have been committed to
            integrity, elegance, and unparalleled customer service."
          </p>

          {/* Feature list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-emerald-900 border border-emerald-800 text-amber-500 group-hover:bg-amber-500 group-hover:text-emerald-950 transition-colors">
                <Target size={20} />
              </div>
              <span className="text-white font-bold uppercase tracking-widest text-[10px]">
                Pure Vision
              </span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-emerald-900 border border-emerald-800 text-amber-500 group-hover:bg-amber-500 group-hover:text-emerald-950 transition-colors">
                <Award size={20} />
              </div>
              <span className="text-white font-bold uppercase tracking-widest text-[10px]">
                Premium Quality
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
