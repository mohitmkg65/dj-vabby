/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Instagram, Youtube, Mail, MapPin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-black border-t border-white/5 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2">
            <h2 className="text-4xl font-display font-bold tracking-widest text-gold mb-8 italic">
              <span className="text-white not-italic">DJ</span> VABBY
              <span className="block text-[10px] font-alt not-italic uppercase tracking-[0.8em] text-white/30 mt-2">VABSTER | PREMIUM ENT.</span>
            </h2>
            <p className="font-serif text-lg text-white/40 max-w-sm mb-10 leading-relaxed">
              Curating elite soundscapes for the most prestigious gatherings across the globe. Elevate your event with the art of luxury sound.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all">
                <Youtube size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-alt text-[10px] uppercase tracking-widest text-gold mb-8 font-bold">Quick Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Videos', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="font-serif text-white/50 hover:text-gold transition-colors text-lg">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-alt text-[10px] uppercase tracking-widest text-gold mb-8 font-bold">Global Booking</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin size={18} className="text-white/20 mt-1" />
                <p className="font-serif text-white/50 text-lg">Headquarters in Pune, available for international fly-ins.</p>
              </div>
              <p className="font-alt text-[11px] uppercase tracking-widest text-white/30">© 2025 DJ VABBY Official. All rights reserved.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-8">
          <p className="font-alt text-[9px] uppercase tracking-[0.4em] text-white/20">
            Cinematic Experience Designed for Excellence
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-2 text-white/20 hover:text-gold transition-colors"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
            <span className="text-[9px] uppercase tracking-widest">Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
