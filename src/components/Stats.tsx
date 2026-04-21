/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const brands = [
  'LUXURY HOTELS', 'ELITE EVENTS', 'PRIVATE BOUTIQUE', 'GLOBAL SOIRÉE', 'PRESTIGE GALA'
];

export default function Stats() {
  return (
    <section className="py-20 border-y border-white/5 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-alt text-[10px] uppercase tracking-widest text-white/30">Trusted by Global Luxury Brands</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 items-center opacity-40">
          {brands.map((brand) => (
            <div key={brand} className="text-center group transition-all duration-500 cursor-default">
              <span className="font-display text-lg md:text-xl tracking-tighter group-hover:text-gold transition-colors block italic font-light">
                {brand}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/5 pt-20">
          <div className="text-center">
            <h3 className="text-5xl font-display text-gold mb-2">10+</h3>
            <p className="font-alt text-[11px] uppercase tracking-[0.3em] text-white/40">Years of Luxury Curation</p>
          </div>
          <div className="text-center">
            <h3 className="text-5xl font-display text-gold mb-2">100K+</h3>
            <p className="font-alt text-[11px] uppercase tracking-[0.3em] text-white/40">Collective Audience Reach</p>
          </div>
          <div className="text-center">
            <h3 className="text-5xl font-display text-gold mb-2">100%</h3>
            <p className="font-alt text-[11px] uppercase tracking-[0.3em] text-white/40">Bespoke Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}
