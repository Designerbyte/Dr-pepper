/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <section className="relative h-[80vh] flex items-center overflow-hidden bg-black">
      {/* Cinematic Placeholder Image (Video feel) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1547595628-c61a29f496f0?q=80&w=1974&auto=format&fit=crop" 
          alt="Dr Pepper Cinematic" 
          className="w-full h-full object-cover opacity-50"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <SectionHeader 
            title="Beyond The Brew" 
            subtitle="The Craftsmanship"
            align="left"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative inline-flex items-center group cursor-pointer"
          >
            <div className="w-24 h-24 rounded-full bg-white text-black flex items-center justify-center shadow-2xl transition-all group-hover:bg-electric-red group-hover:text-white group-hover:scale-110">
              <Play className="w-8 h-8 fill-current" />
            </div>
            <div className="ml-8">
              <p className="text-xl font-bold uppercase tracking-widest text-white/80 group-hover:text-white transition-colors">Watch The Legend</p>
              <p className="text-sm font-mono uppercase tracking-[0.3em] text-white/30">Behind the 23 Flavors</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative vertical lines */}
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-white/5" />
      <div className="absolute top-0 right-1/4 translate-x-20 w-[1px] h-full bg-white/10" />
    </section>
  );
}
