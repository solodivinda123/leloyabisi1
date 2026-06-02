/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Member } from '../types';

export default function Members() {
  const membersList: Member[] = [
    {
      id: 'didier',
      name: 'M. Didier Kamerhe',
      role: 'Président Fondateur',
      belt: 'Stratégie & Coopération',
      colorHex: '#dc2626', // Red
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400',
      bio: 'Visionnaire et mécène, il œuvre pour connecter la diaspora et les partenaires internationaux afin de propulser la jeunesse de Kinshasa et d\'ailleurs.'
    },
    {
      id: 'jp-badiashile',
      name: 'M. Jean-Pierre Badiashile',
      role: 'Directeur Encadrement Sportif',
      belt: 'Sport, Santé & Judo',
      colorHex: '#3b82f6', // Blue
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400',
      bio: 'Éducateur sportif d’exception, il supervise l’ensemble de nos programmes d’entraînement athlétique, la détection des talents locaux et les tournois commémoratifs.'
    },
    {
      id: 'sarah-masengu',
      name: 'Mme Sarah Masengu',
      role: 'Directrice Projets Culture & Éducation',
      belt: 'Arts, Dons & Leadership',
      colorHex: '#10b981', // Green
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400',
      bio: 'Coordonne l’insertion professionnelle, l’expression artistique et l’apprentissage entrepreneurial au sein des modules éducatifs de l’ASBL.'
    }
  ];

  return (
    <motion.section 
      id="members" 
      className="py-12 sm:py-16 max-w-7xl mx-auto text-slate-900"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="font-mono text-[10px] text-lelo-red font-bold tracking-widest uppercase mb-2 block">
            NOTRE DIRECTION & PARRAINS
          </span>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase text-slate-900 tracking-tight">
            LE COMITÉ DE LELO YA BISO
          </h2>
          <div className="flex justify-center gap-1 mt-3">
            <div className="w-8 h-1 bg-lelo-blue rounded-full" />
            <div className="w-4 h-1 bg-lelo-red rounded-full" />
          </div>
          <p className="mt-4 text-slate-500 text-sm leading-relaxed max-w-xl mx-auto font-light">
            Une équipe polyvalente et déterminée à faire briller le potentiel unique de la jeunesse congolaise.
          </p>
        </div>

        {/* Members Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch [perspective:1200px]">
          {membersList.map((m, idx) => {
            // Define custom transition states for the cards staggered entrance
            let cardInitial = {};
            let cardWhileInView = {};
            let cardTransition = {};

            if (idx === 0) {
              // 1st card: fades up
              cardInitial = { opacity: 0, y: 55 };
              cardWhileInView = { opacity: 1, y: 0 };
              cardTransition = { duration: 0.7, ease: "easeOut" };
            } else if (idx === 1) {
              // 2nd card: scales in
              cardInitial = { opacity: 0, scale: 0.75 };
              cardWhileInView = { opacity: 1, scale: 1 };
              cardTransition = { duration: 0.7, ease: "easeOut", delay: 0.15 };
            } else {
              // 3rd card: flips in horizontally (around Y-axis)
              cardInitial = { opacity: 0, rotateY: 90 };
              cardWhileInView = { opacity: 1, rotateY: 0 };
              cardTransition = { duration: 0.85, ease: "easeOut", delay: 0.3 };
            }

            return (
              <motion.div 
                key={m.id}
                initial={cardInitial}
                whileInView={cardWhileInView}
                viewport={{ once: true, margin: "-50px" }}
                transition={cardTransition}
                className={`bg-white border border-slate-200 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:scale-[1.03] group hover:shadow-lg ${
                  idx % 2 === 0 ? 'hover:border-lelo-blue hover:shadow-lelo-blue/5' : 'hover:border-lelo-red hover:shadow-lelo-red/5'
                }`}
              >
              <div>
                {/* Photo with responsive scale */}
                <div className="relative h-64 overflow-hidden bg-slate-100 select-none">
                  <img 
                    src={m.avatarUrl} 
                    alt={m.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-500"
                  />
                  
                  {/* Subtle black scrim vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />

                  {/* Badge overlay indicating role */}
                  <div className={`absolute top-4 left-4 text-white text-[9px] uppercase font-mono tracking-wider font-bold py-1.5 px-3.5 rounded-full shadow-sm ${
                    m.role === 'Président Fondateur' ? 'bg-lelo-red' : 'bg-lelo-blue'
                  }`}>
                    {m.role === 'Président Fondateur' ? '⭐ Président' : 'Comité'}
                  </div>
                </div>

                {/* Card description padding */}
                <div className="p-6">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] text-slate-600 font-mono mb-3">
                    <Award size={12} className="text-lelo-red" />
                    <span>Focus : {m.belt}</span>
                  </span>

                  <h3 className="font-display font-extrabold text-base text-slate-900 group-hover:text-lelo-blue transition-colors capitalize">
                    {m.name}
                  </h3>
                  <p className="text-[10px] font-mono tracking-widest uppercase text-lelo-red font-bold mt-1">
                    {m.role}
                  </p>
                  
                  <p className="text-slate-500 text-xs mt-3 leading-relaxed font-light">
                    {m.bio}
                  </p>
                </div>
              </div>

              {/* Bottom bar of the card representing the literal belt */}
              <div className="px-6 py-4.5 border-t border-slate-100 bg-slate-50/75 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">Catégorie</span>
                  {/* The visual physical representations of the focus color */}
                  <span 
                    className="inline-block h-2 rounded-sm" 
                    style={{ 
                      width: '40px',
                      backgroundColor: m.colorHex,
                    }} 
                    title={m.belt}
                  />
                </div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-green-700 font-bold flex items-center gap-1">
                  <ShieldCheck size={12} className="text-green-600" />
                  <span>Officiel Lelo ya Biso</span>
                </div>
              </div>
            </motion.div>
          );
          })}
        </div>

      </div>
    </motion.section>
  );
}
