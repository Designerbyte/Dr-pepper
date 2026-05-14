/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { MERCH } from '../constants';
import { ShoppingCart } from 'lucide-react';

export default function MerchSection() {
  return (
    <section id="merch" className="py-32 bg-[#050505] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader 
          title="The Pepper Shop" 
          subtitle="Lifestyle & Apparel"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MERCH.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden bg-[#111] mb-6">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500" />
                
                {/* Category badge */}
                <div className="absolute top-6 left-6 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <span className="px-4 py-2 glass text-[10px] font-bold uppercase tracking-widest rounded-full">{item.category}</span>
                </div>

                {/* Quick Add Button */}
                <div className="absolute inset-x-6 bottom-6 translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                  <button className="w-full py-4 bg-white text-black font-black uppercase tracking-widest text-xs rounded-2xl flex items-center justify-center gap-2 hover:bg-electric-red hover:text-white">
                    <ShoppingCart className="w-4 h-4" /> Quick Shop
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-start px-2">
                <div>
                  <h4 className="text-xl font-bold uppercase tracking-tight group-hover:text-electric-red transition-colors">{item.name}</h4>
                  <p className="text-white/40 text-sm font-mono mt-1">Official Gear</p>
                </div>
                <span className="text-lg font-display font-black text-white/80">{item.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <button className="px-12 py-5 border border-white/20 rounded-full text-xs font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all">
            See All Collectibles
          </button>
        </div>
      </div>
    </section>
  );
}
