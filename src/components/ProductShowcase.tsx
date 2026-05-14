/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { FLAVORS } from '../constants';

export default function ProductShowcase() {
  return (
    <section id="showcase" className="py-32 bg-[#050505] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cherry/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-electric-red/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader 
          title="The Flavor Vault" 
          subtitle="Explore the legend"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FLAVORS.map((flavor, index) => (
            <motion.div
              key={flavor.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative h-[600px] rounded-[40px] overflow-hidden glass cursor-pointer"
            >
              {/* Card Background image with overlay */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={flavor.image} 
                  alt={flavor.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full p-10 flex flex-col justify-end">
                <motion.div 
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="mb-4"
                >
                  <span className="px-3 py-1 bg-white/10 text-[10px] font-bold uppercase tracking-widest rounded-full border border-white/10">
                    Premium Flavor
                  </span>
                </motion.div>
                
                <h3 className="text-4xl font-display font-black uppercase tracking-tighter leading-tight mb-4">
                  {flavor.name}
                </h3>
                
                <p className="text-white/60 text-sm font-medium leading-relaxed mb-8 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  {flavor.description}
                </p>

                <button className="w-full py-4 rounded-2xl bg-white text-black font-black uppercase tracking-widest text-xs translate-y-10 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 hover:bg-electric-red hover:text-white">
                  Learn More
                </button>
              </div>

              {/* Hover Glow */}
              <div className="absolute inset-0 border-2 border-white/20 rounded-[40px] scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
              <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(255,255,255,0.05)] opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
