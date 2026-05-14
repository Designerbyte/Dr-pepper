/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Menu, ShoppingBag, Search } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex items-center justify-between pointer-events-none"
    >
      <div className="flex items-center gap-8 pointer-events-auto">
        <button id="menu-toggle" className="p-2 hover:bg-white/10 rounded-full transition-colors group">
          <Menu className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium uppercase tracking-[0.2em] text-white/70">
          <a href="#" className="hover:text-white transition-colors">Flavors</a>
          <a href="#" className="hover:text-white transition-colors">Story</a>
          <a href="#" className="hover:text-white transition-colors">Merch</a>
        </div>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 pointer-events-auto">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Dr_Pepper_logo.svg/2560px-Dr_Pepper_logo.svg.png" 
          alt="Dr Pepper Logo" 
          className="h-10 md:h-12 w-auto filter drop-shadow-lg"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="flex items-center gap-4 pointer-events-auto">
        <button id="search-btn" className="p-2 hover:bg-white/10 rounded-full transition-colors group">
          <Search className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
        </button>
        <button id="cart-btn" className="p-2 hover:bg-white/10 rounded-full transition-colors group relative">
          <ShoppingBag className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-electric-red rounded-full shadow-[0_0_10px_rgba(212,18,23,0.8)]" />
        </button>
        <button id="buy-now" className="hidden sm:block px-6 py-2 bg-cherry text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-electric-red transition-all hover:scale-105 active:scale-95 shadow-xl shadow-cherry/20">
          Buy Now
        </button>
      </div>
    </motion.nav>
  );
}
