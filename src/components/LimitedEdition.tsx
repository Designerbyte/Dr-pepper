/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import SectionHeader from './SectionHeader';

export default function LimitedEdition() {
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 12,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Background FX */}
      <div className="absolute inset-0 bg-cherry/10 animate-pulse" />
      <div className="absolute inset-0 bg-grain opacity-20" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto rounded-[60px] overflow-hidden glass relative border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* Visual Side */}
            <div className="relative h-[400px] md:h-auto overflow-hidden group">
               <img 
                src="https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=2114&auto=format&fit=crop" 
                alt="Limited Edition" 
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 md:from-transparent via-transparent to-transparent" />
              <div className="absolute top-8 left-8">
                <span className="px-4 py-2 bg-electric-red text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg animate-bounce">
                  Live Now
                </span>
              </div>
            </div>

            {/* Content Side */}
            <div className="p-12 md:p-20 flex flex-col justify-center gap-8">
              <SectionHeader 
                title="Black Cherry Burst" 
                subtitle="Limited Seasonal Drop"
                align="left"
                className="!mb-0"
              />
              
              <p className="text-white/50 text-xl font-medium leading-relaxed">
                Experience the boldest flavor we've ever crafted. Available exclusively online for a limited time. Once it's gone, it's gone.
              </p>

              {/* Countdown */}
              <div className="flex gap-4 md:gap-8 item-center">
                {Object.entries(timeLeft).map(([label, value]) => (
                  <div key={label} className="text-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10">
                      <span className="text-2xl md:text-3xl font-display font-black">{String(value).padStart(2, '0')}</span>
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white/30 mt-2 block">{label}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-6">
                <button className="px-10 py-5 bg-electric-red text-white font-black uppercase tracking-widest text-sm rounded-full hover:bg-white hover:text-black transition-all shadow-[0_20px_50px_rgba(212,18,23,0.3)] hover:scale-105 active:scale-95">
                  Get It Before It's Gone
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
