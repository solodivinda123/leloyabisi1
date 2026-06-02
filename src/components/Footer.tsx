/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Award, 
  MessageSquare, 
  LogIn,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';
import { LeloLogo } from './Navbar';

interface FooterProps {
  onOpenLogin: () => void;
  onOpenContact: () => void;
}

export default function Footer({ onOpenLogin, onOpenContact }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-100 relative border-t-4 border-lelo-blue overflow-hidden">
      
      {/* Dynamic tactile buttons focus banner */}
      <div className="bg-slate-950 py-12 sm:py-16 border-b border-slate-800 relative z-10 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h3 className="font-display font-extrabold text-lg sm:text-xl uppercase tracking-wider mb-2 text-white">
            REJOIGNEZ LA GRANDE COMMUNAUTÉ LELO YA BISO
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto mb-8 font-light leading-relaxed">
            Écrivez-nous pour demander des renseignements administratifs ou connectez-vous directement à votre carnet d'athlète.
          </p>
          
          {/* 2 final centered buttons as requested strictly by the user */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Button 1: S'écrire - style rouge */}
            <button 
              onClick={onOpenContact}
              className="w-full sm:w-auto min-w-[200px] bg-lelo-red hover:bg-lelo-blue text-white font-bold py-3.5 px-8 rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-md shadow-lelo-red/10 cursor-pointer font-display text-xs uppercase tracking-wider hover:scale-[1.01]"
            >
              <MessageSquare size={15} />
              <span>S'écrire</span>
            </button>

            {/* Button 2: Se connecter - style noir */}
            <button 
              onClick={onOpenLogin}
              className="w-full sm:w-auto min-w-[200px] bg-transparent hover:bg-white/5 border border-slate-800 hover:border-lelo-red text-white font-bold py-3.5 px-8 rounded-xl flex items-center justify-center gap-2.5 transition-all cursor-pointer font-display text-xs uppercase tracking-wider hover:scale-[1.01]"
            >
              <LogIn size={15} className="text-lelo-red" />
              <span>Se connecter</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main informative columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch">
          
          {/* Column 1: Presentation & slogan */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <LeloLogo className="w-8 h-8" />
              <span className="font-display text-md font-extrabold tracking-wider uppercase text-white">
                LELO <span className="text-lelo-red">YA</span> BISO
              </span>
            </div>
            
            <p className="text-slate-400 text-xs leading-relaxed font-light">
              Association sans but lucratif reconnue par l'État congolais. Nous œuvrons pour la promotion, la valorisation et l'indépendance de la jeunesse en RDC à travers le sport, la culture, l'éducation et l'entrepreneuriat.
            </p>

            {/* Social handles with true martial responsive color */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#facebook" className="p-2 bg-white/5 hover:bg-lelo-red text-slate-300 hover:text-white rounded-lg transition-colors" aria-label="Facebook">
                <Facebook size={15} />
              </a>
              <a href="#twitter" className="p-2 bg-white/5 hover:bg-lelo-red text-slate-300 hover:text-white rounded-lg transition-colors" aria-label="Twitter">
                <Twitter size={15} />
              </a>
              <a href="#instagram" className="p-2 bg-white/5 hover:bg-lelo-red text-slate-300 hover:text-white rounded-lg transition-colors" aria-label="Instagram">
                <Instagram size={15} />
              </a>
              <a href="#youtube" className="p-2 bg-white/5 hover:bg-lelo-red text-slate-300 hover:text-white rounded-lg transition-colors" aria-label="Youtube">
                <Youtube size={15} />
              </a>
            </div>
          </div>

          {/* Column 2: Legal rules & code moral */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-lelo-red">
              NOS CRÉDOS D'ACTION
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-slate-400 font-mono">
              <span>● Le Sport d’Élite</span>
              <span>● L’Éveil Culturel</span>
              <span>● l’Apprentissage</span>
              <span>● Le Mentorat</span>
              <span>● Le Don de soi</span>
              <span>● L’Union Solidaire</span>
              <span>● l'Indépendance</span>
              <span>● Le Rayonnement</span>
            </div>
          </div>

          {/* Column 3: Contact & Address coordinates */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-lelo-red">
              CONTACT & ASBL COORDINATES
            </h4>
            
            <div className="space-y-3 text-xs text-slate-400 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-lelo-red shrink-0 mt-0.5" />
                <span>N° 45 Avenue de la Justice, Commune de la Gombe, Ville-Province de Kinshasa, RDC & France.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-lelo-red shrink-0" />
                <span>+243 831 700 110 (WhatsApp Secrétariat)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-lelo-red shrink-0" />
                <span>contact@leloyabiso.cd</span>
              </div>
            </div>
          </div>

        </div>

        {/* Lower layout license text */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <p>
            © {currentYear} LELO YA BISO ASBL. Tous droits réservés.
          </p>
          <div className="flex gap-4">
            <a href="#privacy" className="hover:text-white transition-colors">Politique de Confidentialité</a>
            <span className="text-slate-800">|</span>
            <a href="#terms" className="hover:text-white transition-colors">Mentions Légales RDC</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
