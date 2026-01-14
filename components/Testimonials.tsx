'use client';

import { Quote, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const reviews = [
  {
    id: 1,
    name: 'Rakibul Hasan',
    role: 'Premium Member',
    text: "The most exquisite platform I've ever encountered. Each piece is a masterpiece, and the support team is world-class.",
    initials: 'RH',
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    role: 'Luxury Collector',
    text: 'Authenticity and elegance define Lumina. Their collection of watches and gems is unparalleled in the market today.',
    initials: 'SJ',
  },
  {
    id: 3,
    name: 'Ahmend Sharif',
    role: 'Gold Patron',
    text: 'Seamless transactions and high-security delivery. It feels good to know my investments are in safe hands.',
    initials: 'AS',
  },
  {
    id: 4,
    name: 'Sophia Rossi',
    role: 'Art Curator',
    text: 'Finally, a platform that understands the soul of luxury. The curation is perfect, and the experience is truly royal.',
    initials: 'SR',
  },
];

export const Testimonials = () => {
  const [index, setIndex] = useState(0);

  // অটো-স্লাইড লজিক (প্রতি ৪ সেকেন্ডে পরিবর্তন হবে)
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prevIndex =>
        prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
      );
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-emerald-950 relative overflow-hidden">
      <div className="container mx-auto px-6 text-center relative z-10">
        {/* Header */}
        <div className="mb-16 space-y-4">
          <div className="flex justify-center gap-1 text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="currentColor" />
            ))}
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white tracking-tight">
            The <span className="italic text-amber-500">Lumina</span> Experience
          </h2>
          <p className="text-emerald-500 font-bold text-[10px] uppercase tracking-[0.4em]">
            Voices of our elite collectors
          </p>
        </div>

        {/* Testimonial Slider Container */}
        <div className="max-w-4xl mx-auto relative min-h-[450px] md:min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={reviews[index].id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              {/* Big Golden Quote Icon */}
              <div className="text-amber-500/10 mb-6 flex justify-center">
                <Quote size={80} fill="currentColor" />
              </div>

              <div className="bg-emerald-900/10 backdrop-blur-md border border-emerald-800 p-10 md:p-16 rounded-sm shadow-2xl">
                <p className="text-xl md:text-2xl text-emerald-100 font-serif italic leading-relaxed mb-10">
                  "{reviews[index].text}"
                </p>

                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 bg-gradient-to-tr from-amber-500 to-amber-200 rounded-full mb-4 p-[2px]">
                    <div className="w-full h-full bg-emerald-900 rounded-full flex items-center justify-center text-amber-500 font-black text-xl">
                      {reviews[index].initials}
                    </div>
                  </div>
                  <h3 className="text-white font-bold tracking-widest uppercase text-sm">
                    {reviews[index].name}
                  </h3>
                  <p className="text-amber-500/60 text-[10px] font-bold uppercase tracking-widest mt-1">
                    {reviews[index].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic Navigation Dots */}
        <div className="flex justify-center gap-3 mt-12 relative z-20">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-[2px] transition-all duration-500 ${
                i === index
                  ? 'w-12 bg-amber-500'
                  : 'w-6 bg-emerald-800 hover:bg-emerald-700'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
