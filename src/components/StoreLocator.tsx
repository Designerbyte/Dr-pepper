/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { MapPin, ArrowUpRight } from 'lucide-react';

export default function StoreLocator() {
  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto glass rounded-[60px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-16 border-white/5 shadow-2xl">
          <div className="w-full md:w-1/2 space-y-8">
             <SectionHeader 
                title="Find Your Flavor" 
                subtitle="Nearby Legend"
                align="left"
                className="!mb-0"
              />
              <p className="text-white/50 text-xl font-medium leading-relaxed">
                The legend is closer than you think. Use our locator to find Dr Pepper at a retailer near you.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-6 py-4 bg-white/5 rounded-2xl border border-white/10 text-sm font-bold uppercase tracking-widest flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-electric-red" /> 7-Eleven
                </div>
                <div className="px-6 py-4 bg-white/5 rounded-2xl border border-white/10 text-sm font-bold uppercase tracking-widest flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-electric-red" /> Walmart
                </div>
                <div className="px-6 py-4 bg-white/5 rounded-2xl border border-white/10 text-sm font-bold uppercase tracking-widest flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-electric-red" /> Target
                </div>
              </div>
              <button className="flex items-center gap-2 group px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-sm rounded-full hover:bg-electric-red hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-xl">
                Open Maps <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
          </div>

          <div className="w-full md:w-1/2 relative">
             <div className="aspect-square relative rounded-[40px] overflow-hidden border border-white/10">
               {/* Map Placeholder */}
               <div className="absolute inset-0 bg-[#111] animate-pulse" />
               <div className="absolute inset-0 opacity-40 mix-blend-overlay">
                 <img 
                    src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?q=80&w=2070&auto=format&fit=crop" 
                    alt="Map Texture" 
                    className="w-full h-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
               </div>
               {/* Pulsing pins */}
               <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute top-1/4 left-1/3 w-4 h-4 bg-electric-red rounded-full shadow-[0_0_20px_rgba(212,18,23,1)]" 
               />
               <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="absolute top-1/2 right-1/4 w-4 h-4 bg-electric-red rounded-full shadow-[0_0_20px_rgba(212,18,23,1)]" 
               />
               <motion.div 
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-electric-red rounded-full shadow-[0_0_20px_rgba(212,18,23,1)]" 
               />

               <div className="absolute bottom-8 left-8 right-8 p-6 glass rounded-2xl flex items-center justify-between">
                 <div>
                   <p className="text-[10px] font-bold uppercase tracking-widest text-white/50">Closest Store</p>
                   <p className="text-sm font-bold">2.4 Miles Away</p>
                 </div>
                 <div className="w-10 h-10 rounded-full bg-electric-red flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5" />
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
