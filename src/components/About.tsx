/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, Target, Award, HeartHandshake, Eye } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const values = [
    {
      title: 'Solidarité',
      desc: 'Soutien aux plus démunis, entraide communautaire et citoyenneté active.',
      icon: <HeartHandshake size={20} />,
    },
    {
      title: 'Entrepreneuriat',
      desc: 'Encourager l’esprit d’initiative, l’indépendance financière et la création d’activités.',
      icon: <Award size={20} />,
    },
    {
      title: 'Culture & Talents',
      desc: 'Promouvoir et valoriser l’expression artistique, l’éducation et les dons exceptionnels de nos jeunes.',
      icon: <Eye size={20} />,
    },
    {
      title: 'Sport & Santé',
      desc: 'Encadrer par le judo et d’autres sports pour développer la rigueur physique et morale.',
      icon: <Shield size={20} />,
    }
  ];

  return (
    <section 
      id="about" 
      className="py-12 sm:py-20 max-w-7xl mx-auto overflow-hidden text-slate-900 px-4 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        
        {/* LEFT COLUMN: Slides in from left with blur reveal */}
        <motion.div 
          className="lg:col-span-6 flex flex-col justify-between space-y-8"
          initial={{ opacity: 0, x: -75, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {/* Title Group */}
          <div className="text-left">
            <span className="font-mono text-[10px] text-lelo-red font-bold tracking-widest uppercase mb-2 block">
              HISTOIRE & VISION LELO YA BISO
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-slate-900 tracking-tight">
              C’est quoi exactement ?
            </h2>
            <div className="flex gap-1 my-3">
              <div className="w-8 h-1 bg-lelo-blue rounded-full" />
              <div className="w-4 h-1 bg-lelo-red rounded-full" />
            </div>
            <p className="text-slate-500 text-sm leading-relaxed font-light">
              Fondée sous la présidence de <strong>Didier Kamerhe</strong>, l’association sans but lucratif (ASBL) <strong>LELO YA BISO</strong> réunit des passionnés et des mentors déterminés à offrir des perspectives d’avenir concrètes à la jeunesse congolaise.
            </p>
          </div>

          {/* Mission Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:scale-[1.01] hover:shadow-sm duration-350 flex-1">
            <div className="space-y-4">
              <div className="p-3 bg-red-50 border border-red-100 text-lelo-red rounded-xl inline-block">
                <Target size={22} />
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold uppercase text-slate-900">
                Notre Double Ancrage : Kinshasa & France
              </h3>
              <p className="text-slate-650 text-slate-600 text-xs sm:text-sm leading-relaxed font-light">
                Grâce à notre implantation binationale, nous mobilisons des ressources, des soutiens et des compétences en France et sur le sol congolais pour maximiser notre impact. Nous agissons activement sur trois fronts prioritaires : encadrer la jeunesse kinoise face à l’oisiveté, promouvoir les vertus éducatives du sport et développer des initiatives solidaires durables.
              </p>
            </div>
            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="text-xs font-mono text-lelo-blue uppercase tracking-wider font-semibold">Synergie Internationale au service du Congo</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Fades in with scale-up effect */}
        <motion.div 
          className="lg:col-span-6 flex flex-col justify-between space-y-8"
          initial={{ opacity: 0, scale: 0.88 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {/* Vision Card */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all hover:scale-[1.01] hover:shadow-sm duration-350">
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 border border-slate-200 text-slate-800 rounded-xl inline-block">
                <Eye size={22} />
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold uppercase text-slate-900">
                L'idée derrière : Plus que du sport
              </h3>
              <p className="text-slate-650 text-slate-600 text-xs sm:text-sm leading-relaxed font-light">
                L’objectif fondamental de Lelo ya Biso est d'offrir une alternative positive globale aux jeunes de Kinshasa : occuper sainement par des tournois sportifs et judokas de haut niveau, valoriser les dons et talents artistiques locaux congolais, et stimuler l’apprentissage entrepreneurial. C’est la clé pour amorcer un changement durable et faire rayonner la RDC.
              </p>
            </div>
            <div className="mt-6 border-t border-slate-100 pt-4">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-wider font-semibold">Slogan : Occupier sainement ● Valoriser ● Développer</p>
            </div>
          </div>

          {/* President's Showcase block with Quote */}
          <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex-1 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row items-stretch h-full">
              
              {/* Left side photo representing President Didier Kamerhe */}
              <div className="relative w-full sm:w-[180px] min-h-[220px] shrink-0 overflow-hidden bg-slate-100 select-none">
                <img 
                  src="https://oral-beige-belakw6r.edgeone.app/646850318_952788780600351_6597524794258462668_n.jpg" 
                  alt="Président Didier Kamerhe"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-all duration-500 scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 sm:from-transparent via-transparent to-transparent" />
                
                {/* Badge overlay representing ASBL leadership */}
                <div className="absolute bottom-3 left-3 bg-white border border-slate-200 px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-sm">
                  <span className="text-[9px] font-mono font-bold text-slate-900 uppercase tracking-wider">ASBL PRÉSIDENCE</span>
                </div>
              </div>

              {/* Right side content with rich quote layout */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center">
                <span className="text-[9px] font-mono text-lelo-red font-bold uppercase tracking-wider">
                  MOT DU PRÉSIDENT FONDATEUR
                </span>
                <h3 className="font-display text-base font-extrabold text-slate-900 uppercase mt-0.5 leading-snug">
                  M. Didier Kamerhe
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">Président de Lelo ya Biso</p>
                
                {/* Grand creative quote block */}
                <blockquote className="mt-2.5 border-l-2 border-lelo-blue pl-3 relative">
                  <p className="text-xs text-slate-705 text-slate-600 italic font-light leading-relaxed">
                    "La jeunesse kinoise regorge d'énergie créative, sportive et entrepreneuriale. Lelo ya Biso est là pour leur donner la visibilité, les repères et des structures solides pour que ce potentiel se transforme en vagues d'opportunités ici et à l'international."
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Association 4 core values carousel/grid */}
      <div className="mt-16 border-t border-slate-100 pt-16">
        <h4 className="font-display font-bold text-center text-xs uppercase text-slate-400 tracking-widest mb-8">
          NOS PILIERS FONDAMENTAUX
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {values.map((v, idx) => (
            <div 
              key={v.title}
              className={`bg-white border border-slate-200 p-5 rounded-2xl transition-all hover:scale-[1.02] border-l-4 shadow-sm ${
                idx % 2 === 0 ? 'border-l-lelo-blue' : 'border-l-lelo-red'
              }`}
            >
              <div className={`p-2 rounded-lg inline-block mb-3 border ${
                idx % 2 === 0 ? 'bg-blue-50 border-blue-100 text-lelo-blue' : 'bg-red-50 border-red-100 text-lelo-red'
              }`}>
                {v.icon}
              </div>
              <h5 className="font-display font-bold text-slate-900 text-sm uppercase">{v.title}</h5>
              <p className="text-slate-500 text-xs mt-1.5 leading-relaxed font-light">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
