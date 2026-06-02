/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Calendar, MapPin, Clock, Users, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { CompetitionEvent } from '../types';

interface CompetitionsProps {
  onOpenRegisterWithEvent: (eventTitle: string) => void;
}

export default function Competitions({ onOpenRegisterWithEvent }: CompetitionsProps) {
  const eventsList: CompetitionEvent[] = [
    {
      id: 'event-forum-kinois',
      title: 'Forum LELO YA BISO de l’Entrepreneuriat & des Talents',
      date: '18 Juillet 2026',
      time: '09h00 - 18h00',
      location: 'Palais du Peuple / Grande Concession, Kinshasa',
      category: 'Entrepreneuriat & Culture',
      description: 'Le grand rendez-vous annuel unissant la jeunesse créative locale aux investisseurs et structures de la diaspora en France. Ateliers et pitchs de projets.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600',
      price: 'Gratuit pour les membres',
      slotsLeft: 45
    },
    {
      id: 'event-coupe-lelo',
      title: 'Coupe Multisports de la Cohésion et du Judo',
      date: '25 Août 2026',
      time: '08h30 - 17h00',
      location: 'Stadium de Selembao, Kinshasa RDC',
      category: 'Sports, Judo & Athlétisme',
      description: 'Grand tournoi intercommunal promouvant l’esprit sportif et le fairplay. Détection de compétences sportives locales et dotation de matériels.',
      image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600',
      price: 'Frais d’inscription offerts',
      slotsLeft: 15
    }
  ];

  return (
    <motion.section 
      id="competitions" 
      className="py-12 sm:py-16 max-w-7xl mx-auto text-slate-900"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        
        {/* Title text */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="font-mono text-[10px] text-lelo-red font-bold tracking-widest uppercase mb-2 block">
            ÉVÉNEMENTS & RENCONTRES LELO YA BISO
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-slate-900">
            PROGRAMMES ET RENCONTRES
          </h2>
          <div className="flex justify-center gap-1 mt-3">
            <div className="w-8 h-1 bg-lelo-blue rounded-full" />
            <div className="w-4 h-1 bg-lelo-red rounded-full" />
          </div>
          <p className="mt-4 text-slate-500 text-sm leading-relaxed max-w-xl mx-auto font-light">
            Découvrez nos prochains événements phares. Rejoignez-nous pour encourager l’expression sportive, culturelle et entrepreneuriale de notre jeunesse.
          </p>
        </div>

        {/* Competitions Card Grid - Masonry style with 2 offset items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start max-w-5xl mx-auto">
          {eventsList.map((evt, idx) => (
            <div 
              key={evt.id}
              className={`relative w-full rounded-3xl overflow-hidden group border border-slate-800/10 shadow-2xl bg-slate-950 transition-all duration-300 ${
                idx === 0 
                  ? 'h-[520px] hover:shadow-[0_0_25px_rgba(14,16,144,0.25)]' 
                  : 'h-[460px] md:mt-12 hover:shadow-[0_0_25px_rgba(229,9,20,0.25)]'
              }`}
            >
              {/* Flyer backdrop image overlay with dark scrim zoom/rotate scroll effect */}
              <div className="absolute inset-0 overflow-hidden bg-slate-950 select-none">
                <motion.img 
                  src={evt.image} 
                  alt={evt.title}
                  initial={{ scale: 1.25, rotate: 2 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="absolute inset-0 w-full h-full object-cover brightness-75 contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent z-1" />
              </div>

              {/* Category overlay */}
              <span className={`absolute top-4 left-4 text-white text-[9px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded-lg shadow-lg z-10 ${
                idx % 2 === 0 ? 'bg-lelo-blue' : 'bg-lelo-red'
              }`}>
                {evt.category}
              </span>

              {/* Overlay text block - translates upward slightly on hover */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 z-10 flex flex-col justify-end text-white transition-all duration-500 ease-out transform translate-y-12 group-hover:translate-y-0">
                <div className="space-y-3.5">
                  <h3 className="font-display font-black text-lg md:text-xl text-white leading-tight uppercase tracking-tight group-hover:text-lelo-red transition-colors">
                    {evt.title}
                  </h3>

                  <p className="text-gray-300 text-xs leading-relaxed font-light font-sans opacity-95">
                    {evt.description}
                  </p>

                  {/* Programmatic list specs with custom indicators */}
                  <div className="space-y-2 border-t border-white/10 pt-3 text-xs text-gray-350 font-medium font-sans">
                    <div className="flex items-center gap-2.5">
                      <Calendar size={12} className="text-lelo-red shrink-0" />
                      <span className="text-gray-300 font-mono text-[11px]">{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock size={12} className="text-lelo-red shrink-0" />
                      <span className="text-gray-300 font-mono text-[11px]">{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <MapPin size={12} className="text-lelo-red shrink-0" />
                      <span className="text-gray-300 truncate font-mono text-[11px]">{evt.location}</span>
                    </div>
                  </div>

                  {/* Visual feedback warning about seats left */}
                  <div className="flex items-center gap-1.5 text-[9px] text-red-400 font-mono font-bold uppercase tracking-widest pt-1">
                    <AlertCircle size={10} />
                    <span>Plus que {evt.slotsLeft} places disponibles</span>
                  </div>

                  {/* Interactive Button that slides up and fades in on hover */}
                  <div className="pt-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                    <button 
                      onClick={() => onOpenRegisterWithEvent(evt.title)}
                      className="w-full bg-lelo-red hover:bg-lelo-blue text-white font-black text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] cursor-pointer shadow-lg shadow-lelo-red/30"
                    >
                      <Users size={13} />
                      <span>S’inscrire à l’Activité</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </motion.section>
  );
}
