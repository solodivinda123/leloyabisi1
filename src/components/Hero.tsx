/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, Shield, Globe, Users, Trophy } from 'lucide-react';

interface HeroProps {
  onOpenRegister: () => void;
}

function Typewriter({ phrases, delay = 80, period = 2000 }: { phrases: string[]; delay?: number; period?: number }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    if (phrases.length === 0) return;

    if (subIndex === phrases[index].length + 1 && !isDeleting) {
      const timeout = setTimeout(() => setIsDeleting(true), period);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, isDeleting ? delay / 2 : delay);

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, index, phrases, delay, period]);

  useEffect(() => {
    setText(phrases[index].substring(0, subIndex));
  }, [subIndex, index, phrases]);

  return (
    <span className="inline-block min-h-[1.125em] text-lelo-red font-black border-r-4 border-lelo-red pr-1 mr-1">
      {text}
    </span>
  );
}

export default function Hero({ onOpenRegister }: HeroProps) {
  const [isPlayingVideoSimulation, setIsPlayingVideoSimulation] = useState(false);

  const handleDiscoverClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden bg-[#0a0d14] text-white min-h-[85vh] flex items-center justify-center p-4 sm:p-8 lg:p-12 shadow-sm border border-slate-200/50"
    >
      {/* Dynamic Backing with Simulated Cinematic video looping & parallax layered imagery */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        {!isPlayingVideoSimulation ? (
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-1000 transform scale-102 group-hover:scale-105"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80&w=1920&h=1080')`,
              filter: 'brightness(0.8) contrast(1.15)' 
            }}
          />
        ) : (
          /* Real YouTube background video embed configured to loop, autoplay and stay muted */
          <div className="absolute inset-0 bg-[#0a0d14] flex items-center justify-center overflow-hidden">
            <iframe 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] h-[160%] min-w-full min-h-full pointer-events-none opacity-80"
              src="https://www.youtube.com/embed/XWg9WS3TvoA?autoplay=1&mute=1&loop=1&playlist=XWg9WS3TvoA&controls=0&start=160&showinfo=0&rel=0&iv_load_policy=3&playsinline=1&modestbranding=1"
              title="Judo Congolais Vidéo de Présentation"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              style={{ border: 'none' }}
            />
            <div className="absolute inset-0 bg-black/20" />
          </div>
        )}

        {/* Beautiful linear gradients and geometric layout constructs to enforce martial-arts visual tone */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent z-1" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/10 z-1" />
        
        {/* Abstract decorative graphic: judo tatami lines */}
        <div className="absolute bottom-0 left-0 right-0 h-48 opacity-10 bg-[linear-gradient(90deg,rgba(255,255,255,.07)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.07)_1px,transparent_1px)] bg-[size:40px_40px] z-1" />

        {/* Floating geometric shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-1">
          {/* Drifting circle */}
          <motion.div 
            className="absolute w-24 h-24 rounded-full border border-red-500/10 bg-red-500/5 top-1/4 left-8 sm:left-14"
            animate={{
              y: [0, -35, 0],
              x: [0, 20, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Drifting rotated square */}
          <motion.div 
            className="absolute w-16 h-16 border border-yellow-500/15 bg-yellow-500/5 bottom-24 right-10 sm:right-28 rounded-xl"
            animate={{
              y: [0, 50, 0],
              x: [0, -25, 0],
              rotate: [45, 225, 45],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Drifting polygon structure */}
          <motion.div 
            className="absolute w-36 h-36 border-l border-b border-blue-500/10 bg-blue-500/5 top-24 right-1/4 rounded-3xl"
            animate={{
              y: [0, -45, 0],
              x: [0, 35, 0],
              rotate: [-20, 20, -20],
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          {/* Drifting pill */}
          <motion.div 
            className="absolute w-44 h-12 border border-red-650/10 bg-red-600/5 rounded-full bottom-1/3 left-1/5 hidden md:block"
            animate={{
              y: [0, 30, 0],
              x: [0, -20, 0],
              rotate: [15, -15, 15],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>

      {/* Main presentation content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto py-12 sm:py-20 flex flex-col items-center text-center">
        
        {/* Tiny flag/ribbon badge with DRC & France theme colors */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-lelo-red text-white rounded-full text-[10px] font-bold tracking-widest uppercase mb-6 shadow-sm shadow-lelo-red/20"
        >
          <span className="flex gap-0.5">
            <span className="w-1.5 h-3 bg-blue-500 rounded-sm" />
            <span className="w-1.5 h-3 bg-yellow-500 rounded-sm" />
            <span className="w-1.5 h-3 bg-white rounded-sm" />
          </span>
          <span>Double Ancrage ● KINSHASA & FRANCE</span>
        </motion.div>

        {/* Master creative title (H1) and slogans with dynamic Typewriter */}
        <motion.h1 
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter text-white uppercase max-w-5xl leading-tight"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          PROPULSER LA JEUNESSE PAR <br />
          <Typewriter phrases={["LE SPORT", "LA CULTURE", "L'ÉDUCATION", "L'ENTREPRENEURIAT", "LES TALENTS"]} />
        </motion.h1>

        {/* Catchy creative subtext */}
        <motion.p 
          className="mt-6 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed font-sans font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          Lelo ya Biso est une Association Sans But Lucratif (ASBL) qui mise sur la jeunesse congolaise. En alliant sport, expression culturelle et entreprenariat, nous offrons des opportunités concrètes et positives pour faire briller les talents locaux de Kinshasa jusqu'à l'international.
        </motion.p>

        {/* Interactive action triggers */}
        <motion.div 
          className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 justify-center w-full"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button 
            onClick={onOpenRegister}
            className="w-full sm:w-auto bg-lelo-red hover:bg-lelo-blue text-white font-bold text-xs uppercase px-7 py-3.5 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-md shadow-lelo-red/20 hover:scale-[1.02] cursor-pointer font-display"
          >
            <span>S'inscrire</span>
            <ArrowRight size={14} />
          </button>

          <a 
            href="#about"
            onClick={handleDiscoverClick}
            className="w-full sm:w-auto bg-white text-black hover:bg-slate-100 font-bold text-xs uppercase px-7 py-3.5 rounded-xl flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] font-display"
          >
            <span>Découvrir l'ASBL</span>
          </a>

          {/* Quick cinematic background video triggers */}
          <button 
            onClick={() => setIsPlayingVideoSimulation(!isPlayingVideoSimulation)}
            className="w-full sm:w-auto p-2.5 px-4 bg-white/10 border border-white/10 rounded-full hover:bg-red-600/20 hover:text-red-500 transition-all flex items-center justify-center gap-2 text-[10px] font-mono font-medium text-gray-300 cursor-pointer"
            title="Activer la vidéo d'ambiance"
          >
            <Play size={12} className={isPlayingVideoSimulation ? "text-red-500 animate-ping" : ""} />
            <span>{isPlayingVideoSimulation ? "Désactiver Vidéo" : "Mode Cinématique"}</span>
          </button>
        </motion.div>

        {/* Association Key high-end figures row */}
        <motion.div 
          className="mt-12 sm:mt-18 grid grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-4xl bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 sm:p-6 text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-lelo-red">
              <Users size={16} />
              <span className="font-display font-black text-xl sm:text-2xl font-mono text-white">1000+</span>
            </div>
            <p className="text-[10px] font-mono tracking-wider uppercase text-slate-400">Jeunes Encadrés</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-lelo-red">
              <Globe size={16} />
              <span className="font-display font-black text-xl sm:text-2xl font-mono text-white">2</span>
            </div>
            <p className="text-[10px] font-mono tracking-wider uppercase text-slate-400">Ancrages: Kinshasa & France</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-lelo-red">
              <Shield size={16} />
              <span className="font-display font-black text-xl sm:text-2xl font-mono text-white">5+</span>
            </div>
            <p className="text-[10px] font-mono tracking-wider uppercase text-slate-400">Domaines D'Actions</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-lelo-red">
              <Trophy size={16} />
              <span className="font-display font-black text-xl sm:text-2xl font-mono text-white">20+</span>
            </div>
            <p className="text-[10px] font-mono tracking-wider uppercase text-slate-400">Projets & Partenaires</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
