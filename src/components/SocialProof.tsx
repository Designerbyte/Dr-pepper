/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { TESTIMONIALS } from '../constants';
import { Twitter, Instagram, Video } from 'lucide-react';

export default function SocialProof() {
  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader 
          title="Voice of the Peppers" 
          subtitle="One of a Kind Community"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-[40px] flex flex-col gap-6 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                {t.platform === 'twitter' && <Twitter className="w-12 h-12" />}
                {t.platform === 'instagram' && <Instagram className="w-12 h-12" />}
                {t.platform === 'tiktok' && <Video className="w-12 h-12" />}
              </div>

              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.user} className="w-12 h-12 rounded-full border border-white/20" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-tight">{t.user}</h4>
                  <p className="text-xs text-white/40 font-mono">{t.handle}</p>
                </div>
              </div>

              <p className="text-white/70 italic leading-relaxed text-lg">
                "{t.content}"
              </p>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Verified Pepper</span>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-1 h-1 rounded-full bg-electric-red shadow-[0_0_5px_rgba(212,18,23,1)]" />
                  ))}
                </div>
              </div>

              {/* Decorative border glow */}
              <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 rounded-[40px] transition-all" />
            </motion.div>
          ))}
        </div>

        {/* Global stats */}
        <div className="mt-32 flex flex-wrap justify-between items-center gap-12 bg-white/5 backdrop-blur-md p-12 rounded-[50px] border border-white/10">
          <div className="space-y-2">
            <span className="text-5xl md:text-7xl font-display font-black text-stroke-white text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>135+</span>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/50">Years of History</p>
          </div>
          <div className="space-y-2">
            <span className="text-5xl md:text-7xl font-display font-black text-white/80">23</span>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/50">Unique Flavors</p>
          </div>
          <div className="space-y-2">
            <span className="text-5xl md:text-7xl font-display font-black text-stroke-white text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>∞</span>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-white/50">Fans Worldwide</p>
          </div>
        </div>
      </div>
    </section>
  );
}
