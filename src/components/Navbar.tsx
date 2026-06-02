/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Landmark, User, Award } from 'lucide-react';

export function LeloLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <img 
      src="https://fat-amaranth-0wr99qpi.edgeone.app/307696556_111423648394798_8262836346826522774_n.jpg"
      alt="Lelo ya Biso Logo"
      className={`${className} shrink-0 rounded-lg object-cover bg-white border border-slate-200/50 shadow-xs`}
      referrerPolicy="no-referrer"
    />
  );
}

interface NavbarProps {
  onOpenLogin: () => void;
  onOpenContact: () => void;
}

export default function Navbar({ onOpenLogin, onOpenContact }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuItems = [
    { name: 'Accueil', href: '#home' },
    { name: 'À Propos', href: '#about' },
    { name: 'Membres', href: '#members' },
    { name: 'Actualités', href: '#news' },
    { name: 'Compétitions', href: '#competitions' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <nav 
        id="main-navigation"
        className={`fixed top-4 left-4 right-4 z-40 max-w-7xl mx-auto transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 border border-slate-200/90 py-3 shadow-md backdrop-blur-md rounded-2xl' 
            : 'bg-white border border-slate-200/80 py-3.5 shadow-sm rounded-2xl'
        }`}
      >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Brand Brand */}
            <a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex items-center gap-2.5 group"
            >
              <LeloLogo className="w-10 h-10 group-hover:scale-105 transition-transform" />
              <div className="flex flex-col">
                <h1 className="text-lg font-extrabold tracking-tight uppercase leading-none font-display">
                  <span className="text-lelo-blue">LELO</span> <span className="text-lelo-red">YA</span> <span className="text-lelo-blue">BISO</span>
                </h1>
                <span className="text-[8.5px] font-mono tracking-widest text-slate-500 uppercase leading-none mt-1">
                  SPORT, CULTURE & UNION
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex gap-5">
                {menuItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-lelo-red transition-colors relative py-1.5 group font-display"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-lelo-red transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </div>

              {/* Header Fast Actions */}
              <div className="flex items-center gap-2.5 border-l border-slate-200 pl-5">
                <button 
                  onClick={onOpenLogin}
                  className="bg-slate-100 hover:bg-slate-200 border border-slate-200/80 text-slate-900 font-bold text-xs uppercase py-2 px-4 rounded-xl flex items-center gap-1.5 transition-all text-center leading-none tracking-wide font-display cursor-pointer"
                >
                  <User size={13} className="text-lelo-red" />
                  <span>Mon Espace</span>
                </button>
                <button 
                  onClick={onOpenContact}
                  className="bg-lelo-red hover:bg-lelo-blue text-white font-bold text-xs uppercase py-2 px-4 rounded-xl flex items-center gap-1.5 transition-all shadow-md shadow-lelo-red/15 cursor-pointer text-center leading-none tracking-wide font-display hover:scale-[1.02]"
                >
                  <span>S'écrire</span>
                </button>
              </div>
            </div>

            {/* Mobile Hamburguer toggle */}
            <div className="flex items-center lg:hidden gap-2">
              <button 
                onClick={onOpenLogin}
                className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-900 p-2 rounded-lg transition-all"
                aria-label="Mon Espace"
              >
                <User size={16} className="text-lelo-red" />
              </button>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-slate-700 hover:text-lelo-red hover:bg-slate-100 border border-slate-200 rounded-lg transition-all focus:outline-none"
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile navigation side drawer or overlay drawer using motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            id="mobile-navigation-drawer"
            className="fixed top-[74px] left-4 right-4 bg-white border border-slate-200 rounded-2xl z-35 lg:hidden shadow-xl"
          >
            <div className="px-5 py-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="grid grid-cols-1 gap-1">
                {menuItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="block text-xs font-bold tracking-wider uppercase text-slate-700 hover:text-lelo-red py-3 px-4 rounded-xl hover:bg-slate-50 transition-all font-display"
                  >
                    {item.name}
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100">
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    onOpenLogin();
                  }}
                  className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-900 font-bold text-xs uppercase py-3 rounded-xl transition-all font-display cursor-pointer"
                >
                  <User size={14} className="text-lelo-red" />
                  <span>Mon Espace</span>
                </button>
                <button 
                  onClick={() => {
                    setIsOpen(false);
                    onOpenContact();
                  }}
                  className="flex items-center justify-center gap-2 bg-lelo-red hover:bg-lelo-blue text-white font-bold text-xs uppercase py-3 rounded-xl shadow-md transition-all font-display cursor-pointer"
                >
                  <span>S'écrire</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
