/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Members from './components/Members';
import News from './components/News';
import Competitions from './components/Competitions';
import Footer from './components/Footer';
import { ContactModal, LoginModal, RegisterModal } from './components/Modals';

export default function App() {
  // Navigation & Modals open states controls
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  
  // Registration dynamic contextual types
  const [registerType, setRegisterType] = useState<'member_active' | 'member_young' | 'volunteer' | 'competition'>('member_active');
  const [selectedEventTitle, setSelectedEventTitle] = useState('');

  // S'inscrire triggers points
  const handleOpenRegister = (type: 'member_active' | 'member_young' | 'volunteer') => {
    setRegisterType(type);
    setSelectedEventTitle('');
    setIsRegisterOpen(true);
  };

  // Compétitions participates trigger point
  const handleOpenRegisterWithEvent = (eventTitle: string) => {
    setRegisterType('competition');
    setSelectedEventTitle(eventTitle);
    setIsRegisterOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-slate-100 font-sans overflow-x-hidden text-slate-900 selection:bg-red-600 selection:text-white p-4 space-y-6 md:space-y-8 lg:space-y-12">
      {/* 1. Header Navigation System */}
      <Navbar 
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* 2. Main presentation core container */}
      <main className="relative pt-24 space-y-6 md:space-y-8">
        <Hero onOpenRegister={() => handleOpenRegister('member_active')} />
        <About />
        <Members />
        <News />
        <Competitions onOpenRegisterWithEvent={handleOpenRegisterWithEvent} />
      </main>

      {/* 3. Footer centered callbacks & metadata coordinates */}
      <Footer 
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* 4. Overlay dialog modals controls */}
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
      
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)} 
      />
      
      <RegisterModal 
        isOpen={isRegisterOpen} 
        onClose={() => setIsRegisterOpen(false)}
        initialType={registerType}
        eventTitle={selectedEventTitle}
      />
    </div>
  );
}
