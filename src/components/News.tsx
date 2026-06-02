/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, Newspaper, ChevronDown, ChevronUp, Clock, Bookmark } from 'lucide-react';
import { NewsArticle } from '../types';

export default function News() {
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  const articles: NewsArticle[] = [
    {
      id: 'art-message-president',
      title: 'Didier Kamerhe : « Miser sur la jeunesse congolaise est notre devoir patriotique »',
      excerpt: 'Un appel vibrant adressé à la diaspora et aux forces vives locales pour faire rayonner les talents et l\'indépendance entrepreneuriale en RDC.',
      content: 'Chers compatriotes, chers amis de la RDC, LELO YA BISO n’est pas un simple mouvement associatif, c’est une vision de transformation humaine. Face aux défis actuels de la jeunesse, le sport, la culture et l’entrepreneuriat sont des leviers merveilleux pour canaliser positivement les ambitions de nos forces vives. En installant des programmes d’excellence et de mentorat co-financés par des synergies en France et à Kinshasa, nous offrons à nos jeunes des repères solides pour éviter de basculer dans l’oisiveté. Mon message est un appel à l’action collective : rejoignez-nous pour construire de vrais berceaux d’excellence professionnelle et citoyenne. Lelo ya Biso, c\'est notre avenir commun !',
      date: '02 Juin 2026',
      author: 'Président Didier Kamerhe',
      tag: 'Édito du Président',
      imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'art-tournois-kinshasa',
      title: 'Lancement du programme d’Incubation Entrepreneuriale « Lelo Impulsion »',
      excerpt: 'L\'ASBL lance un cycle d\'ateliers destiné à guider les jeunes créateurs kinois vers l\'indépendance financière et la concrétisation de projets porteurs.',
      content: 'Après l’enthousiasme généré par nos initiatives d’éveil, Lelo ya Biso franchit une étape cruciale en initiant le programme "Lelo Impulsion". Notre directrice des projets, Mme Sarah Masengu, coordonne des coachings intensifs centrés sur les outils informatiques, les plans de micro-commerce et le leadership personnel. Avec l’appui de notre réseau de parrainage de la diaspora en France, les projets les plus structurés bénéficieront d’une bourse d’outillage et d’un accompagnement en micro-crédit. Une formidable alternative à l’exclusion sociale.',
      date: '28 Mai 2026',
      author: 'Comité Projets & Innovation',
      tag: 'Éducation & Business',
      imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=600'
    },
    {
      id: 'art-dojo-renovation',
      title: 'Caravane Multisports et Solidaire : Fête réussie à Selembao',
      excerpt: 'Retour sur la grande halte citoyenne de Lelo ya Biso alliant compétitions de judo, spectacles d’éveil et distributions d’équipements.',
      content: 'La caravane d’impact Lelo ya Biso a fait halte ce week-end dans la commune de Selembao. Sous la coordination de notre directeur d’encadrement sportif Jean-Pierre Badiashile, des centaines de jeunes ont pu s’initier à la motricité, suivre des démonstrations d’arts martiaux et assister à des spectacles théâtraux. L’ASBL a également distribué plus de 300 kits de fournitures scolaires pour soutenir les familles face à la rentrée prochaine. Lelo ya Biso reste fidèle à sa mission : agir de façon concrète sur le quotidien de notre communauté.',
      date: '15 Mai 2026',
      author: 'Secrétariat Social',
      tag: 'Solidarité & Terrain',
      imageUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const handleToggleReadMore = (id: string) => {
    if (activeArticleId === id) {
      setActiveArticleId(null);
    } else {
      setActiveArticleId(id);
    }
  };

  return (
    <motion.section 
      id="news" 
      className="py-12 sm:py-16 max-w-7xl mx-auto text-slate-900"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        
        {/* Header section text */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-xl">
            <span className="font-mono text-[10px] text-lelo-red font-bold tracking-widest uppercase mb-2 block">
              ACTUALITÉS DE L'ASBL
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-slate-900">
              JOURNAL DE LELO YA BISO
            </h2>
            <div className="flex gap-1 mt-3">
              <div className="w-8 h-1 bg-lelo-blue rounded-full" />
              <div className="w-4 h-1 bg-lelo-red rounded-full" />
            </div>
          </div>
          <p className="text-slate-500 text-xs sm:text-sm max-w-sm font-light leading-relaxed">
            Retrouvez les dernières annonces officielles de l'ASBL, les communiqués du Président et l'actualité brûlante du judo Congolais.
          </p>
        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {articles.map((art) => {
            const isExpanded = activeArticleId === art.id;
            return (
              <div 
                key={art.id}
                className="bg-white border border-slate-200 rounded-3xl flex flex-col justify-between overflow-hidden transition-all duration-300 hover:scale-[1.01] hover:shadow-sm hover:border-lelo-blue/30 group"
              >
                <div>
                  {/* Article header photo */}
                  <div className="relative h-56 overflow-hidden bg-slate-100 shrink-0 select-none">
                    <img 
                      src={art.imageUrl} 
                      alt={art.title}
                      className="w-full h-full object-cover transition-all duration-500 hover:scale-103"
                    />
                    <span className="absolute top-4 left-4 bg-lelo-red text-white text-[9px] font-mono tracking-widest uppercase font-bold px-2.5 py-1 rounded-md shadow-sm">
                      {art.tag}
                    </span>
                  </div>

                  {/* Body description */}
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono mb-3 font-semibold uppercase">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} className="text-lelo-red" />
                        <span>{art.date}</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <User size={12} className="text-lelo-blue" />
                        <span className="truncate">{art.author}</span>
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base text-slate-900 leading-snug hover:text-lelo-blue transition-colors">
                      {art.title}
                    </h3>
                    
                    <p className="text-slate-600 text-xs mt-3 leading-relaxed font-light">
                      {art.excerpt}
                    </p>

                    {/* Expandable full-reading box */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-4 pt-4 border-t border-slate-100 overflow-hidden"
                        >
                          <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                            {art.content}
                          </p>
                          <div className="flex items-center gap-1.5 text-[9px] font-mono text-lelo-red mt-3 font-bold uppercase">
                            <Bookmark size={11} />
                            <span>LELO YA BISO Organe d'Information</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Footer read action */}
                <div className="p-6 pt-0 mt-2">
                  <button 
                    onClick={() => handleToggleReadMore(art.id)}
                    className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>{isExpanded ? "Fermer l'article" : "Lire la suite"}</span>
                    {isExpanded ? <ChevronUp size={13} className="text-slate-600" /> : <ChevronDown size={13} className="text-slate-600" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </motion.section>
  );
}
