/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart, Glasses, PartyPopper, Disc3 } from 'lucide-react';

const services = [
  {
    title: 'Luxury Weddings',
    description: 'Transforming your special day into a cinematic masterpiece with seamless transitions and elegant curation.',
    icon: <Heart size={32} />,
    image: 'https://picsum.photos/seed/wedding-dj/600/400'
  },
  {
    title: 'Corporate Galas',
    description: 'Elevating corporate prestige with sophisticated background scores and high-energy networking soundtracks.',
    icon: <Disc3 size={32} />,
    image: 'https://picsum.photos/seed/corporate-event/600/400'
  },
  {
    title: 'Private Performances',
    description: 'Exclusive sound architecture for intimate gatherings, high-end private villas, and elite yacht parties.',
    icon: <Glasses size={32} />,
    image: 'https://picsum.photos/seed/private-party/600/400'
  },
  {
    title: 'Club Residencies',
    description: 'Setting the pace at the worlds most prestigious nightlife destinations with forward-thinking electronic sets.',
    icon: <PartyPopper size={32} />,
    image: 'https://picsum.photos/seed/club-dj/600/400'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-luxury-charcoal">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="font-alt text-[10px] uppercase tracking-[0.5em] text-gold/60 mb-4 block">
              Bespoke Entertainment
            </span>
            <h2 className="text-4xl md:text-5xl leading-tight">
              Premium Services <br />
              <span className="italic font-serif font-light text-white/50">Tailored for Excellence</span>
            </h2>
          </div>
          <div className="hidden md:block w-32 h-[1px] bg-gold/30 mb-4" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden bg-luxury-black border border-white/5 hover:border-gold/20 transition-all duration-500"
            >
              {/* Service Background Image on Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="relative z-10 p-10 md:p-12">
                <div className="text-gold mb-8 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl mb-4 group-hover:text-gold transition-colors duration-300">{service.title}</h3>
                <p className="font-serif text-lg text-white/50 leading-relaxed group-hover:text-white/80 transition-colors duration-500">
                  {service.description}
                </p>
                
                <div className="mt-10 flex items-center gap-2 text-gold opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <span className="font-alt text-[10px] uppercase tracking-widest font-bold">Inquire Now</span>
                  <div className="w-8 h-[1px] bg-gold" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
