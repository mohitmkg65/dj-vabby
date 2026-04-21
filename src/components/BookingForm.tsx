/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Send, MessageCircle, MapPin, Calendar, DollarSign, User } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    eventType: 'Wedding',
    date: '',
    location: '',
    budget: '',
    details: ''
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest. This is a demo - normally this would send an email or store the booking request.');
  };

  return (
    <section id="book" className="py-24 bg-luxury-charcoal relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -skew-x-12 translate-x-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="font-alt text-[10px] uppercase tracking-[0.5em] text-gold/60 mb-4 block">
              Reserve Your Date
            </span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-tight">
              Let's Create <br />
              <span className="italic font-serif font-light text-white/50">Something Iconic</span>
            </h2>
            <p className="font-serif text-lg text-white/60 mb-12 max-w-md leading-relaxed">
              Available for premium global bookings. Inquire today to begin curating your bespoke musical experience.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-4 text-white/40">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gold">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gold/40">Direct Contact</p>
                  <p className="text-white/80 font-display text-lg">management@vabster.com</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-white/40">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gold">
                  <MessageCircle size={20} />
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-[10px] uppercase tracking-widest text-gold/40">Quick WhatsApp</p>
                  <a 
                    href="https://wa.me/#" 
                    className="inline-flex items-center gap-2 px-6 py-2 bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#25D366]/20 transition-all"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-luxury-black p-8 md:p-12 border border-white/5 shadow-2xl overflow-hidden relative"
          >
            {/* Form gold corner accent */}
            <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-gold/40 translate-x-4 -translate-y-4" />

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Enter your name"
                    className="w-full bg-luxury-charcoal border border-white/10 p-4 text-sm focus:border-gold/50 outline-none transition-colors placeholder:text-white/20"
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="example@luxury.com"
                    className="w-full bg-luxury-charcoal border border-white/10 p-4 text-sm focus:border-gold/50 outline-none transition-colors placeholder:text-white/20"
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Event Type</label>
                  <select 
                    className="w-full bg-luxury-charcoal border border-white/10 p-4 text-sm focus:border-gold/50 outline-none transition-colors appearance-none cursor-pointer"
                    onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                  >
                    <option>Luxury Wedding</option>
                    <option>Corporate Gala</option>
                    <option>Private Performance</option>
                    <option>Club / Boutique</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Event Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-luxury-charcoal border border-white/10 p-4 text-sm focus:border-gold/50 outline-none transition-colors text-white/60"
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Location</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/40" size={16} />
                    <input 
                      type="text" 
                      placeholder="City, Country"
                      className="w-full bg-luxury-charcoal border border-white/10 p-4 pl-12 text-sm focus:border-gold/50 outline-none transition-colors placeholder:text-white/20"
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Estimated Budget</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/40" size={16} />
                    <input 
                      type="text" 
                      placeholder="Pricing inquiry"
                      className="w-full bg-luxury-charcoal border border-white/10 p-4 pl-12 text-sm focus:border-gold/50 outline-none transition-colors placeholder:text-white/20"
                      onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Additional Details</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us more about your vision..."
                  className="w-full bg-luxury-charcoal border border-white/10 p-4 text-sm focus:border-gold/50 outline-none transition-colors placeholder:text-white/20 resize-none"
                  onChange={(e) => setFormData({...formData, details: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className="w-full group relative overflow-hidden bg-gold p-5 text-black font-alt font-bold uppercase text-xs tracking-[0.3em] hover:bg-gold-light transition-all"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Request Booking
                  <Send size={14} />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
