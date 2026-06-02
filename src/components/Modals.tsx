/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  MapPin, 
  Phone, 
  Mail, 
  CheckCircle2, 
  Lock, 
  User, 
  Award, 
  Calendar, 
  Download, 
  BookOpen, 
  Flame, 
  ShieldAlert,
  Dribbble,
  Hash,
  ChevronRight,
  TrendingUp,
  Gift,
  Trash2,
  Check,
  Users,
  Settings
} from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface RegisterModalProps extends ModalProps {
  initialType?: 'member_active' | 'member_young' | 'volunteer' | 'competition';
  eventTitle?: string;
}

// ==========================================
// 1. MODAL S'ÉCRIRE (CONTACT)
// ==========================================
export function ContactModal({ isOpen, onClose }: ModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Renseignement général',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call and save message to local storage
    setTimeout(() => {
      try {
        const existingMessages = JSON.parse(localStorage.getItem('yabiso_contact_messages') || '[]');
        const newMessage = {
          id: 'msg_' + Date.now(),
          name: formData.name,
          email: formData.email,
          phone: formData.phone || 'Non renseigné',
          subject: formData.subject,
          message: formData.message,
          submittedAt: new Date().toLocaleDateString('fr-FR') + ' ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
          status: 'new'
        };
        localStorage.setItem('yabiso_contact_messages', JSON.stringify([newMessage, ...existingMessages]));
        
        // Dispatch custom event to notify other components of state changes
        window.dispatchEvent(new Event('yabiso_storage_update'));
      } catch (err) {
        console.error("LocalStorage persistence error:", err);
      }
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Renseignement général',
      message: '',
    });
    setSubmitted(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="contact-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            id="contact-modal-container"
            className="relative w-full max-w-2xl bg-judo-charcoal border border-judo-red/30 rounded-2xl shadow-2xl overflow-hidden my-8"
          >
            {/* Header banner */}
            <div className="bg-gradient-to-r from-judo-black via-judo-red to-judo-black h-2 w-full animate-pulse" />
            
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-judo-red hover:bg-white/10 rounded-full transition-colors z-10"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>

            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-judo-red/10 border border-judo-red/30 rounded-xl text-judo-red">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white">Écrire à LELO YA BISO</h3>
                  <p className="text-sm text-gray-400">Présidence, Secrétariat général ou Partenariats</p>
                </div>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Nom complet *</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                        placeholder="Ex: Patient Mwamba"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Adresse Email *</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                        placeholder="Ex: patient@gmail.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Téléphone (WhatsApp optionnel)</label>
                      <input 
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                        placeholder="Ex: +243 831 700 110"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Sujet de votre message *</label>
                      <select 
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                      >
                        <option value="Renseignement général">Renseignement général</option>
                        <option value="Demande d'Adhésion">Demande d'Adhésion</option>
                        <option value="Opportunité de Partenariat">Partenariat & Sponsoring</option>
                        <option value="Bénévolat aux Compétitions">Devenir Bénévole</option>
                        <option value="Message direct au Président">Message au Président D. Kamhere</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Message *</label>
                    <textarea 
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors resize-none"
                      placeholder="Votre message ou projet de partenariat..."
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-gray-800">
                    <p className="text-xs text-gray-400 flex items-center gap-1">
                      <ShieldAlert size={14} className="text-judo-red" />
                      Nous répondons en général sous 24h à 48h.
                    </p>
                    <button 
                      type="submit"
                      disabled={loading}
                      className="bg-judo-red hover:bg-judo-red-dark text-white font-semibold px-6 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer disabled:opacity-50"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Envoyer le Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="inline-flex p-3 bg-green-500/10 border border-green-500/30 rounded-full text-green-500 mb-2">
                    <CheckCircle2 size={40} />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white">Message Envoyé avec Succès !</h4>
                  <p className="text-gray-300 max-w-md mx-auto text-sm leading-relaxed">
                    Merci <strong className="text-white">{formData.name}</strong>, votre requête concernant <strong className="text-judo-red">{formData.subject}</strong> a bien été enregistrée par le secrétariat de LELO YA BISO.
                  </p>
                  <p className="text-xs text-gray-400">
                    Une copie de suivi vous a été envoyée par courriel électronique à <span className="text-white">{formData.email}</span>.
                  </p>
                  <div className="pt-6 flex justify-center gap-3">
                    <button 
                      onClick={resetForm}
                      className="border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white px-5 py-2.5 rounded-xl transition-colors text-sm cursor-pointer"
                    >
                      Écrire un autre message
                    </button>
                    <button 
                      onClick={onClose}
                      className="bg-judo-red hover:bg-judo-red-dark text-white px-5 py-2.5 rounded-xl font-semibold transition-colors text-sm cursor-pointer"
                    >
                      Revenir au site
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// ==========================================
// 2. MODAL SE CONNECTER (PORTAIL ADMIN & MEMBRE)
// ==========================================
export function LoginModal({ isOpen, onClose }: ModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogged, setIsLogged] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // States for administrative lists
  const [messages, setMessages] = useState<any[]>([]);
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'stats' | 'messages' | 'registrations'>('stats');

  // Load and pre-populate lists on modal open
  React.useEffect(() => {
    if (isOpen) {
      // 1. Contact inquiries
      const storedMsgs = localStorage.getItem('yabiso_contact_messages');
      if (!storedMsgs) {
        const defaultMsgs = [
          {
            id: 'msg_default_1',
            name: 'Maître Sylvain Kabasele',
            email: 'sylvain.k@gmail.com',
            phone: '+243 812 405 912',
            subject: 'Demande d\'Adhésion',
            message: 'Bonjour Président Abraham, je souhaite affilier mon club de 25 jeunes judokas rattachés à Bandalungwa à LELO YA BISO pour coordonner nos entraînements et participer aux compétitions fédérales de cette année. Quel est le montant de la cotisation requise ? Excellent travail pour la promotion du judo d\'élite en RDC !',
            submittedAt: '01/06/2026 10:14',
            status: 'new'
          },
          {
            id: 'msg_default_2',
            name: 'Sarah Kankolongo',
            email: 'sarah.k@biacongo.cd',
            phone: '+243 898 333 115',
            subject: 'Opportunité de Partenariat',
            message: 'Cher secrétaire Lelo ya Biso, nous apprécions l\'engouement de la jeunesse congolaise suscité par les récentes compétitions de LELO YA BISO. Nous aimerions proposer un accord de partenariat pour équiper vos tatamis ou fournir des bouteilles d\'eau énergisantes lors du prochain grand tournoi d\'excellence de Kinshasa. Pouvons-nous avoir un entretien ?',
            submittedAt: '31/05/2026 16:45',
            status: 'new'
          },
          {
            id: 'msg_default_3',
            name: 'Papy Mwamba Mukendi',
            email: 'papy.mwamba@gmail.com',
            phone: '+243 815 550 110',
            subject: 'Renseignement général',
            message: 'Bonjour, j\'habite vers Limete. Est-ce que vous proposez une section d\'initiation judo pour les enfants de moins de 10 ans ? Si oui, quels sont les jours d\'entraînement programmés ? Merci d\'avance.',
            submittedAt: '30/05/2026 12:20',
            status: 'resolved'
          }
        ];
        localStorage.setItem('yabiso_contact_messages', JSON.stringify(defaultMsgs));
        setMessages(defaultMsgs);
      } else {
        setMessages(JSON.parse(storedMsgs));
      }

      // 2. Member registrations
      const storedRegs = localStorage.getItem('yabiso_registrations');
      if (!storedRegs) {
        const defaultRegs = [
          {
            id: 'reg_default_1',
            firstName: 'Jean-Paul',
            lastName: 'Mbuyi',
            email: 'jp.mbuyi@gmail.com',
            phone: '+243 821 500 401',
            registerType: 'member_active',
            category: 'Seniors (+18 ans)',
            experience: 'Intermédiaire (Ceinture Jaune/Orange)',
            volunteerMission: 'N/A',
            submittedAt: '01/06/2026 11:30',
            status: 'pending'
          },
          {
            id: 'reg_default_2',
            firstName: 'Dorcas',
            lastName: 'Kanyama',
            email: 'dorcas.kany@gmail.com',
            phone: '+243 813 900 123',
            registerType: 'volunteer',
            category: 'Bénévole',
            experience: 'Bénévole',
            volunteerMission: 'Communication, photos, et réseaux sociaux',
            submittedAt: '31/05/2026 18:05',
            status: 'approved'
          },
          {
            id: 'reg_default_3',
            firstName: 'Prince',
            lastName: 'Tshibangu',
            email: 'prince.tshi@leloyabiso.cd',
            phone: '+243 898 123 456',
            registerType: 'competition',
            category: 'Compétiteur',
            experience: 'Avancé (Ceinture Marron/Noire)',
            volunteerMission: 'N/A',
            eventTitle: 'CHAMPIONNAT NATIONAL D\'EXCELLENCE 2026',
            submittedAt: '30/05/2026 14:15',
            status: 'pending'
          }
        ];
        localStorage.setItem('yabiso_registrations', JSON.stringify(defaultRegs));
        setRegistrations(defaultRegs);
      } else {
        setRegistrations(JSON.parse(storedRegs));
      }
    }
  }, [isOpen]);

  // Handle storage updates dispatch events
  React.useEffect(() => {
    const handleUpdate = () => {
      const storedMsgs = localStorage.getItem('yabiso_contact_messages');
      const storedRegs = localStorage.getItem('yabiso_registrations');
      if (storedMsgs) setMessages(JSON.parse(storedMsgs));
      if (storedRegs) setRegistrations(JSON.parse(storedRegs));
    };
    window.addEventListener('yabiso_storage_update', handleUpdate);
    return () => window.removeEventListener('yabiso_storage_update', handleUpdate);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    setTimeout(() => {
      setLoading(false);
      const cleanEmail = email.trim().toLowerCase();
      if (cleanEmail === 'abrahamlumbuku@gmail.com' && password === 'solodivinda') {
        setIsLogged(true);
        setError('');
      } else {
        setError('Accès sécurisé réservé uniquement à l\'adresse abrahamlumbuku@gmail.com avec son mot de passe dédié.');
      }
    }, 1000);
  };

  const autoFillDemo = () => {
    setEmail('abrahamlumbuku@gmail.com');
    setPassword('solodivinda');
  };

  const handleLogout = () => {
    setIsLogged(false);
    setEmail('');
    setPassword('');
  };

  // State manipulation triggers for contacts & users
  const handleToggleMessageResolved = (id: string) => {
    const updated = messages.map(msg => 
      msg.id === id ? { ...msg, status: msg.status === 'resolved' ? 'new' : 'resolved' } : msg
    );
    setMessages(updated);
    localStorage.setItem('yabiso_contact_messages', JSON.stringify(updated));
  };

  const handleDeleteMessage = (id: string) => {
    const updated = messages.filter(msg => msg.id !== id);
    setMessages(updated);
    localStorage.setItem('yabiso_contact_messages', JSON.stringify(updated));
  };

  const handleToggleRegApproved = (id: string) => {
    const updated = registrations.map(reg => 
      reg.id === id ? { ...reg, status: reg.status === 'approved' ? 'pending' : 'approved' } : reg
    );
    setRegistrations(updated);
    localStorage.setItem('yabiso_registrations', JSON.stringify(updated));
  };

  const handleDeleteReg = (id: string) => {
    const updated = registrations.filter(reg => reg.id !== id);
    setRegistrations(updated);
    localStorage.setItem('yabiso_registrations', JSON.stringify(updated));
  };

  const pendingRegsCount = registrations.filter(r => r.status === 'pending').length;
  const newMessagesCount = messages.filter(m => m.status === 'new').length;

  const adminData = {
    name: 'Abraham Lumbuku',
    belt: 'Ceinture Noire 3ème Dan',
    role: 'Administrateur Principal & Président de l\'ASBL',
    licenceNumber: 'YBS-ADMIN-2026-X8',
    expiryDate: 'Permanent (Administrateur)',
    clubStatus: 'Secrétariat Général Actif',
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="login-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            id="login-modal-container"
            className={`relative w-full ${isLogged ? 'max-w-5xl' : 'max-w-md'} bg-judo-charcoal border border-judo-gold/30 rounded-2xl shadow-2xl overflow-hidden my-8 transition-all duration-300`}
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-judo-red hover:bg-white/10 rounded-full transition-colors z-35"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>

            {!isLogged ? (
              // LOGIN CARD STATE (Locked to Abraham Lumbuku account only)
              <div className="p-6 sm:p-8">
                <div className="text-center mb-6">
                  <div className="inline-flex p-3 bg-judo-red/10 border border-judo-gold/30 rounded-full text-judo-gold mb-3 animate-pulse">
                    <Lock size={28} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">Espace Président & Admin</h3>
                  <p className="text-xs text-gray-400 mt-1">Saisissez vos identifiants d'administration pour accéder au carnet de bord</p>
                </div>

                {error && (
                  <div className="mb-4 p-3.5 bg-red-950/40 border border-red-500/35 text-red-400 text-xs rounded-xl flex items-start gap-2.5 leading-relaxed">
                    <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Identifiant d'Admin (Email)</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                        <User size={16} />
                      </span>
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-judo-black border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-white text-sm focus:border-judo-gold focus:outline-none transition-colors"
                        placeholder="abrahamlumbuku@gmail.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Mot de passe</label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
                        <Lock size={16} />
                      </span>
                      <input 
                        type="password" 
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full bg-judo-black border border-gray-800 rounded-lg pl-10 pr-4 py-2.5 text-white text-sm focus:border-judo-gold focus:outline-none transition-colors"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={loading}
                    className="w-full bg-judo-red hover:bg-judo-red-dark text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer disabled:opacity-50 mt-4 shadow-lg shadow-judo-red/10"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <span>Accéder au Tableau de Bord</span>
                    )}
                  </button>
                </form>


              </div>
            ) : (
              // LOGGED IN ADMIN PORTAL EXPERIENCE (For abrahamlumbuku@gmail.com)
              <div className="flex flex-col lg:flex-row h-full max-h-[85vh] overflow-y-auto">
                
                {/* Lateral interactive administrator badge sidebar */}
                <div className="bg-judo-black p-6 lg:p-8 lg:w-80 border-r border-gray-800 flex flex-col justify-between shrink-0">
                  <div className="space-y-6">
                    <div className="text-center relative">
                      <div className="relative inline-block">
                        {/* Abraham Portrait Badge representation */}
                        <div className="w-24 h-24 rounded-full border-2 border-judo-gold mx-auto overflow-hidden bg-judo-charcoal flex items-center justify-center text-judo-gold text-2xl font-black shadow-lg">
                          AL
                        </div>
                        <div className="absolute bottom-0 right-3 bg-judo-gold text-judo-black p-1 rounded-full border border-judo-black">
                          <ShieldAlert size={14} className="text-judo-charcoal" />
                        </div>
                      </div>
                      <h4 className="font-display text-lg font-bold text-white mt-4 leading-tight">{adminData.name}</h4>
                      <p className="text-xs text-judo-gold font-mono font-bold mt-1 uppercase tracking-widest">{adminData.belt}</p>
                      
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-judo-gold/10 border border-judo-gold/25 rounded-md text-[9px] font-mono font-bold text-judo-gold uppercase mt-3 tracking-wider">
                        <Settings size={10} />
                        <span>Administrateur</span>
                      </div>
                    </div>

                    <div className="space-y-2.5 bg-white/5 p-4 rounded-xl border border-white/10 text-xs">
                      <div className="flex justify-between items-center py-1">
                        <span className="text-gray-400">Rôle :</span>
                        <span className="text-white font-medium text-right text-[11px] font-sans">{adminData.role}</span>
                      </div>
                      <div className="flex justify-between items-center py-1 border-t border-white/5">
                        <span className="text-gray-400">Statut :</span>
                        <span className="text-green-400 font-bold text-[10px] uppercase font-mono tracking-wider">{adminData.clubStatus}</span>
                      </div>
                      <div className="flex justify-between items-center py-1 border-t border-white/5">
                        <span className="text-gray-400">ID Licence :</span>
                        <span className="font-mono text-white text-[10px]">{adminData.licenceNumber}</span>
                      </div>
                      <div className="flex justify-between items-center py-1 border-t border-white/5">
                        <span className="text-gray-400 font-sans font-light">Session :</span>
                        <span className="text-gray-300 font-sans font-medium">{adminData.expiryDate}</span>
                      </div>
                    </div>

                    {/* Quick navigation settings list */}
                    <div className="hidden lg:block space-y-2">
                      <span className="text-[10px] font-mono tracking-wider uppercase text-gray-500 font-bold block">Vue d'ensemble</span>
                      <nav className="space-y-1">
                        <button 
                          onClick={() => setActiveTab('stats')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${activeTab === 'stats' ? 'bg-judo-gold/15 border-l-2 border-judo-gold text-judo-gold' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                        >
                          <span>Statistiques & Activité</span>
                          <TrendingUp size={12} />
                        </button>
                        <button 
                          onClick={() => setActiveTab('registrations')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${activeTab === 'registrations' ? 'bg-judo-gold/15 border-l-2 border-judo-gold text-judo-gold' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                        >
                          <span className="flex items-center gap-1.5">
                            Inscriptions S'inscrire
                            {pendingRegsCount > 0 && (
                              <span className="bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">{pendingRegsCount}</span>
                            )}
                          </span>
                          <Users size={12} />
                        </button>
                        <button 
                          onClick={() => setActiveTab('messages')}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${activeTab === 'messages' ? 'bg-judo-gold/15 border-l-2 border-judo-gold text-judo-gold' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                        >
                          <span className="flex items-center gap-1.5">
                            Messages S'écrire
                            {newMessagesCount > 0 && (
                              <span className="bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">{newMessagesCount}</span>
                            )}
                          </span>
                          <Mail size={12} />
                        </button>
                      </nav>
                    </div>
                  </div>

                  <div className="pt-6 lg:pt-0 mt-6 border-t border-gray-800 lg:border-none">
                    <button 
                      onClick={handleLogout}
                      className="w-full text-center border border-gray-800 hover:border-judo-red/50 text-gray-400 hover:text-white text-xs font-semibold py-2.5 rounded-lg transition-colors cursor-pointer"
                    >
                      Se déconnecter (Admin)
                    </button>
                  </div>
                </div>

                {/* Dashboard body area and modules */}
                <div className="flex-1 p-6 lg:p-8 space-y-6 overflow-y-auto">
                  
                  {/* Top-level bar with tabs for mobile view & core title */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-850 pb-5">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white uppercase tracking-tight">Bureau de Contrôle LELO YA BISO</h3>
                      <p className="text-xs text-gray-400 mt-1">Espace professionnel réservé au Président Abraham Lelo ya Biso</p>
                    </div>
                    
                    {/* Compact stats icons */}
                    <div className="flex items-center gap-2 font-mono text-[10px]">
                      <div className="bg-judo-black px-3 py-1.5 rounded-lg border border-gray-800">
                        <span className="text-gray-500">MESSAGES: </span>
                        <span className="text-judo-gold font-bold">{messages.length}</span>
                      </div>
                      <div className="bg-judo-black px-3 py-1.5 rounded-lg border border-gray-800">
                        <span className="text-gray-500">Membres: </span>
                        <span className="text-judo-gold font-bold">148 Actifs</span>
                      </div>
                    </div>
                  </div>

                  {/* Horizontal Tabs switcher for small screens or mobile grids */}
                  <div className="flex lg:hidden bg-judo-black/80 p-0.5 rounded-xl border border-gray-850 text-xs gap-1">
                    <button 
                      onClick={() => setActiveTab('stats')}
                      className={`flex-1 py-2 text-center rounded-lg font-bold transition-all ${activeTab === 'stats' ? 'bg-judo-gold/15 text-judo-gold border border-judo-gold/25' : 'text-gray-400'}`}
                    >
                      Stats
                    </button>
                    <button 
                      onClick={() => setActiveTab('registrations')}
                      className={`flex-1 py-1.5 text-center rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === 'registrations' ? 'bg-judo-gold/15 text-judo-gold border border-judo-gold/25' : 'text-gray-400'}`}
                    >
                      Inscriptions ({registrations.length})
                    </button>
                    <button 
                      onClick={() => setActiveTab('messages')}
                      className={`flex-1 py-1.5 text-center rounded-lg font-bold transition-all flex items-center justify-center gap-1.5 ${activeTab === 'messages' ? 'bg-judo-gold/15 text-judo-gold border border-judo-gold/25' : 'text-gray-400'}`}
                    >
                      Messages ({messages.length})
                    </button>
                  </div>

                  {/* ────────────────────────────────────────────────────────
                      TAB 1: STATS & OVERVIEW
                      ──────────────────────────────────────────────────────── */}
                  {activeTab === 'stats' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {/* Metric widgets row */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        
                        <div className="bg-judo-black/55 border border-gray-800 p-4 rounded-xl flex items-center gap-3.5">
                          <div className="p-3 bg-judo-red/15 border border-judo-red/30 text-judo-red rounded-lg">
                            <Flame size={20} />
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Demandes Adhésions</p>
                            <p className="text-xl font-bold text-white font-mono">{registrations.length} Inscrits</p>
                            <span className="text-[10px] text-judo-gold">{pendingRegsCount} en attente de licence</span>
                          </div>
                        </div>

                        <div className="bg-judo-black/55 border border-gray-800 p-4 rounded-xl flex items-center gap-3.5">
                          <div className="p-3 bg-amber-500/10 border border-amber-500/25 text-amber-500 rounded-lg">
                            <TrendingUp size={20} />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center">
                              <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Taux d'engagement</p>
                              <span className="text-[11px] font-mono text-amber-500 font-bold">92%</span>
                            </div>
                            <div className="w-full bg-white/10 h-1.5 rounded-full mt-2 overflow-hidden">
                              <div className="bg-amber-500 h-full rounded-full" style={{ width: '92%' }} />
                            </div>
                            <p className="text-[9px] text-gray-400 font-sans mt-1">Évaluation technique dojos RDC</p>
                          </div>
                        </div>

                        <div className="bg-judo-black/55 border border-gray-800 p-4 rounded-xl flex items-center gap-3.5">
                          <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg">
                            <Mail size={20} />
                          </div>
                          <div>
                            <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Requêtes S'écrire</p>
                            <p className="text-xl font-bold text-white font-mono">{messages.length} reçus</p>
                            <span className="text-[10px] text-green-400">{messages.filter(m => m.status === 'resolved').length} traitées</span>
                          </div>
                        </div>

                      </div>

                      {/* Administrative alerts notice board & files downloads */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        
                        <div className="space-y-4">
                          <h4 className="font-display font-bold text-white text-md flex items-center gap-2">
                            <BookOpen size={16} className="text-judo-gold" />
                            <span>Notes de Campagne - Administrateur</span>
                          </h4>
                          
                          <div className="bg-judo-black/40 border border-gray-850 p-4 rounded-xl space-y-3.5 text-xs text-gray-300">
                            <div className="border-l-2 border-judo-gold pl-3 py-1 space-y-1">
                              <span className="font-bold text-white text-[11px] uppercase tracking-wide">1. Sécurité & Contrôle</span>
                              <p className="text-gray-400 leading-relaxed text-[11px]">Tous les dojos affiliés à Kinshasa et en province doivent soumettre l'historique complet de leurs athlètes avant le début de la saison d'évaluation de juillet 2026.</p>
                            </div>
                            <div className="border-l-2 border-gray-600 pl-3 py-1 space-y-1">
                              <span className="font-bold text-gray-300 text-[11px] uppercase tracking-wide">2. Cotisations ASBL</span>
                              <p className="text-gray-400 leading-relaxed text-[11px]">Les modules de traitement en ligne des licences numérisées (via la plateforme LELO YA BISO) sont sous validation. Les paiements de cotisations se font par virement ou direct-Momo aux dojos.</p>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-display font-bold text-white text-md flex items-center gap-2">
                            <Hash size={16} className="text-judo-gold" />
                            <span>Historique d'activité de l'ASBL</span>
                          </h4>
                          <div className="bg-judo-black/40 border border-gray-850 p-4 rounded-xl space-y-3 text-xs">
                            <p className="text-gray-400 text-[11px] leading-relaxed">Téléchargez les listes d'élèves, les inscriptions aux événements de judo et les messages reçus de la population congolaise archivés au format Excel/PDF.</p>
                            
                            <div className="flex flex-col gap-2 pt-1 font-mono">
                              <button 
                                onClick={() => alert("Téléchargement du rapport complet des inscriptions en cours... Yabiso_Membres_2026.csv")}
                                className="w-full bg-judo-gold/15 hover:bg-judo-gold/25 border border-judo-gold/25 text-judo-gold font-bold py-2.5 px-3 rounded-lg flex items-center justify-between text-xs tracking-wide hover:scale-[1.01] transition-transform cursor-pointer"
                              >
                                <span className="flex items-center gap-2">
                                  <Download size={14} />
                                  Exporter Membres ({registrations.length})
                                </span>
                                <span className="text-[10px] opacity-75">CSV</span>
                              </button>
                              
                              <button 
                                onClick={() => alert("Téléchargement de l'index des requêtes de contact... Yabiso_Messages_2026.xlsx")}
                                className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium py-2 px-3 rounded-lg flex items-center justify-between text-xs cursor-pointer"
                              >
                                <span className="flex items-center gap-2">
                                  <Download size={14} />
                                  Exporter Inquiries ({messages.length})
                                </span>
                                <span className="text-[10px] text-gray-500">XLSX</span>
                              </button>
                            </div>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}

                  {/* ────────────────────────────────────────────────────────
                      TAB 2: REGISTRATIONS LIST (S'INSCRIRE PERSISTED)
                      ──────────────────────────────────────────────────────── */}
                  {activeTab === 'registrations' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="flex justify-between items-center border-b border-gray-850 pb-2">
                        <h4 className="font-display font-bold text-white text-md">Registre des Inscriptions d'Adhésion</h4>
                        <span className="text-[11px] font-mono text-gray-400">Total : {registrations.length}</span>
                      </div>

                      {registrations.length === 0 ? (
                        <div className="text-center py-12 border border-dashed border-gray-800 rounded-xl">
                          <Users size={32} className="text-gray-600 mx-auto mb-2" />
                          <p className="text-xs text-gray-400">Aucune fiche d'inscription n'est actuellement enregistrée.</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {registrations.map((reg) => (
                            <div 
                              key={reg.id} 
                              className={`bg-judo-black/40 border p-4 sm:p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all hover:bg-judo-black/75 ${
                                reg.status === 'approved' ? 'border-green-600/30' : 'border-gray-800'
                              }`}
                            >
                              <div className="space-y-2.5">
                                <div className="flex flex-wrap items-center gap-2.5">
                                  <span className="font-display font-extrabold text-sm text-white">
                                    {reg.firstName} {reg.lastName}
                                  </span>
                                  
                                  {/* Label based on registration category */}
                                  <span className={`text-[9px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded-md ${
                                    reg.registerType === 'volunteer' 
                                      ? 'bg-amber-600/20 text-amber-400 border border-amber-600/30' 
                                      : reg.registerType === 'competition'
                                      ? 'bg-red-600/20 text-red-400 border border-red-600/30'
                                      : 'bg-blue-600/20 text-blue-400 border border-blue-600/30'
                                  }`}>
                                    {reg.registerType === 'volunteer' ? 'Bénévole' : reg.registerType === 'competition' ? 'Compétition' : 'Adhésion'}
                                  </span>

                                  {reg.status === 'approved' ? (
                                    <span className="bg-green-500/15 text-green-400 border border-green-500/30 text-[9px] font-mono font-extrabold px-2 py-0.5 rounded-lg uppercase tracking-wide">
                                      Licence Validée
                                    </span>
                                  ) : (
                                    <span className="bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[9px] font-mono font-extrabold px-2 py-0.5 rounded-lg uppercase tracking-wide">
                                      En attente
                                    </span>
                                  )}
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-gray-300">
                                  <div className="flex items-center gap-2">
                                    <Mail size={12} className="text-gray-500 shrink-0" />
                                    <span className="text-gray-400">Email:</span>
                                    <a href={`mailto:${reg.email}`} className="hover:text-judo-gold transition-colors truncate max-w-[140px]">{reg.email}</a>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Phone size={12} className="text-gray-500 shrink-0" />
                                    <span className="text-gray-400">Tél RDC:</span>
                                    <a href={`tel:${reg.phone}`} className="hover:text-judo-gold transition-colors whitespace-nowrap">{reg.phone}</a>
                                  </div>
                                  <div className="flex items-center gap-2 select-text">
                                    <BookOpen size={12} className="text-gray-500 shrink-0" />
                                    <span className="text-gray-400">Niveau/Mission:</span>
                                    <span className="text-white truncate font-medium max-w-[180px]">{reg.registerType === 'volunteer' ? reg.volunteerMission : reg.experience}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Calendar size={12} className="text-gray-500 shrink-0" />
                                    <span className="text-gray-400 font-sans">Inscrit le:</span>
                                    <span className="text-gray-450 font-mono text-[11px]">{reg.submittedAt}</span>
                                  </div>
                                </div>

                                {reg.eventTitle && (
                                  <div className="text-[10px] bg-red-650/15 border border-red-950 px-2.5 py-1.5 rounded-lg text-red-400 inline-block">
                                    Événement cible: <strong className="text-white">{reg.eventTitle}</strong>
                                  </div>
                                )}
                              </div>

                              <div className="flex items-center gap-2.5 md:border-l md:border-gray-800 md:pl-5 self-end md:self-center shrink-0">
                                <button 
                                  onClick={() => handleToggleRegApproved(reg.id)}
                                  className={`p-2.5 rounded-xl border transition-all ${
                                    reg.status === 'approved' 
                                      ? 'bg-amber-600/10 border-amber-500/20 text-amber-500 hover:bg-amber-600/20' 
                                      : 'bg-green-600/10 border-green-500/20 text-green-400 hover:bg-green-600/20'
                                  }`}
                                  title={reg.status === 'approved' ? "Suspendre l'approbation" : "Valider l'adhésion officielle"}
                                >
                                  {reg.status === 'approved' ? <X size={14} /> : <Check size={14} />}
                                </button>
                                
                                <button 
                                  onClick={() => handleDeleteReg(reg.id)}
                                  className="p-2.5 rounded-xl bg-red-600/10 border border-red-500/20 text-red-400 hover:bg-red-600/20 transition-all"
                                  title="Supprimer la fiche d'inscription"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* ────────────────────────────────────────────────────────
                      TAB 3: CONTACT FORM MESSAGES (S'ÉCRIRE PERSISTED)
                      ──────────────────────────────────────────────────────── */}
                  {activeTab === 'messages' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <div className="flex justify-between items-center border-b border-gray-850 pb-2">
                        <h4 className="font-display font-bold text-white text-md">Requêtes reçues via le formulaire S'écrire</h4>
                        <span className="text-[11px] font-mono text-gray-400">Total : {messages.length}</span>
                      </div>

                      {messages.length === 0 ? (
                        <div className="text-center py-12 border border-dashed border-gray-800 rounded-xl">
                          <Mail size={32} className="text-gray-600 mx-auto mb-2" />
                          <p className="text-xs text-gray-400">Aucun message de contact n'est enregistré dans l'historique.</p>
                        </div>
                      ) : (
                        <div className="space-y-3.5">
                          {messages.map((msg) => (
                            <div 
                              key={msg.id}
                              className={`bg-judo-black/45 border p-4 sm:p-5 rounded-2xl space-y-3 transition-colors hover:bg-judo-black/80 ${
                                msg.status === 'resolved' ? 'border-green-600/20 opacity-80' : 'border-gray-800'
                              }`}
                            >
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-850 pb-2">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <p className="text-sm font-extrabold text-white">{msg.name}</p>
                                    <span className="text-[9px] text-gray-500 font-mono tracking-wide">{msg.submittedAt}</span>
                                  </div>
                                  <p className="text-[11px] text-judo-gold font-mono uppercase tracking-widest">{msg.subject}</p>
                                </div>

                                <div className="flex items-center gap-2">
                                  {msg.status === 'resolved' ? (
                                    <span className="bg-green-500/10 text-green-400 border border-green-500/20 text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded-lg">
                                      Traité et Archivé
                                    </span>
                                  ) : (
                                    <span className="bg-red-500/15 text-red-400 border border-red-500/20 text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded-lg animate-pulse">
                                      Nouveau Message
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Long text of inquiry printed elegantly */}
                              <p className="text-xs text-gray-300 leading-relaxed font-sans select-text italic bg-white/5 p-3 rounded-lg border border-white/5">
                                "{msg.message}"
                              </p>

                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs pt-1.5">
                                <div className="flex flex-wrap gap-x-4 gap-y-1 text-gray-400 font-sans">
                                  <span>Email: <a href={`mailto:${msg.email}`} className="text-gray-300 hover:text-judo-gold underline transition-colors">{msg.email}</a></span>
                                  <span>Tél: <span className="text-gray-300">{msg.phone}</span></span>
                                </div>

                                <div className="flex items-center gap-2 self-end shrink-0">
                                  <button 
                                    onClick={() => handleToggleMessageResolved(msg.id)}
                                    className={`px-3 py-1.5 rounded-lg border text-[11px] font-semibold flex items-center gap-1 transition-all ${
                                      msg.status === 'resolved'
                                        ? 'bg-amber-600/10 hover:bg-amber-650/15 border-amber-500/20 text-amber-500'
                                        : 'bg-green-600/10 hover:bg-green-650/15 border-green-500/20 text-green-400'
                                    }`}
                                  >
                                    <Check size={11} />
                                    <span>{msg.status === 'resolved' ? "Marquer non traité" : "Marquer comme traité"}</span>
                                  </button>

                                  <button 
                                    onClick={() => handleDeleteMessage(msg.id)}
                                    className="p-1.5 rounded-lg bg-red-600/10 hover:bg-red-650/15 border border-red-500/20 text-red-400 transition-all"
                                    title="Supprimer définitivement"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  )}

                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}


// ==========================================
// 3. MODAL S'INSCRIRE (S'ADHÉRER / BÉNÉVOLE)
// ==========================================
export function RegisterModal({ isOpen, onClose, initialType = 'member_active', eventTitle }: RegisterModalProps) {
  const [registerType, setRegisterType] = useState(initialType);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    category: 'Seniors (+18 ans)',
    experience: 'Débutant absolu',
    volunteerMission: 'Épicentre de l\'organisation (Logistique/Accueil)',
    terms: false
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync state if initialType prop changes when opened
  React.useEffect(() => {
    if (isOpen) {
      setRegisterType(initialType);
      setSubmitted(false);
    }
  }, [isOpen, initialType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate register and save to local storage
    setTimeout(() => {
      try {
        const existingRegistrations = JSON.parse(localStorage.getItem('yabiso_registrations') || '[]');
        const newReg = {
          id: 'reg_' + Date.now(),
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          registerType: registerType,
          category: registerType === 'volunteer' ? 'Bénévole' : (registerType === 'competition' ? 'Compétiteur' : formData.category),
          experience: registerType === 'volunteer' ? 'Bénévole' : formData.experience,
          volunteerMission: registerType === 'volunteer' ? formData.volunteerMission : 'N/A',
          eventTitle: registerType === 'competition' ? (eventTitle || 'Tournoi de Judo') : undefined,
          submittedAt: new Date().toLocaleDateString('fr-FR') + ' ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }),
          status: 'pending'
        };
        localStorage.setItem('yabiso_registrations', JSON.stringify([newReg, ...existingRegistrations]));

        // Dispatch custom event to notify other components of state updates
        window.dispatchEvent(new Event('yabiso_storage_update'));
      } catch (err) {
        console.error("LocalStorage persistence error:", err);
      }
      setLoading(false);
      setSubmitted(true);
    }, 1300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="register-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            id="register-modal-container"
            className="relative w-full max-w-xl bg-judo-charcoal border border-judo-red/30 rounded-2xl shadow-2xl overflow-hidden my-8"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-judo-red hover:bg-white/10 rounded-full transition-colors z-10"
              aria-label="Fermer"
            >
              <X size={20} />
            </button>
 
            <div className="p-6 sm:p-8">
              {!submitted ? (
                <>
                  <div className="mb-6">
                    <h3 className="font-display text-2xl font-bold text-white">S'inscrire à LELO YA BISO</h3>
                    <p className="text-xs text-gray-400 mt-1">Rejoignez la grande famille de la jeunesse congolaise d’excellence par le sport et la culture.</p>
                    
                    {/* Navigation selection header buttons inside registration */}
                    <div className="flex bg-judo-black/80 p-1 rounded-xl border border-gray-800 mt-4 text-xs">
                      <button 
                        type="button"
                        onClick={() => setRegisterType('member_active')}
                        className={`flex-1 text-center py-2 rounded-lg font-medium transition-colors cursor-pointer ${registerType === 'member_active' || registerType === 'member_young' ? 'bg-judo-red text-white' : 'text-gray-400 hover:text-white'}`}
                      >
                        S'adhérer (Membre)
                      </button>
                      <button 
                        type="button"
                        onClick={() => setRegisterType('volunteer')}
                        className={`flex-1 text-center py-2 rounded-lg font-medium transition-colors cursor-pointer ${registerType === 'volunteer' ? 'bg-judo-red text-white' : 'text-gray-400 hover:text-white'}`}
                      >
                        Bénévole
                      </button>
                      <button 
                        type="button"
                        onClick={() => setRegisterType('competition')}
                        className={`flex-1 text-center py-2 rounded-lg font-medium transition-colors cursor-pointer ${registerType === 'competition' ? 'bg-judo-red text-white' : 'text-gray-400 hover:text-white'}`}
                      >
                        Activité / Événement
                      </button>
                    </div>
                  </div>
 
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {registerType === 'competition' && eventTitle && (
                      <div className="p-3 bg-red-500/10 border border-judo-red/30 rounded-xl text-xs text-gray-300">
                        Vous vous inscrivez à l'activité : <strong>{eventTitle}</strong>
                      </div>
                    )}
 
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Prénom *</label>
                        <input 
                          type="text" 
                          required
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                          placeholder="Ex: Dieudonné"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Nom *</label>
                        <input 
                          type="text" 
                          required
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                          placeholder="Ex: Kabasele"
                        />
                      </div>
                    </div>
 
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Email *</label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                          placeholder="dieudo@gmail.com"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Téléphone RDC ou France *</label>
                        <input 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                          placeholder="Ex: +243 831 700 110"
                        />
                      </div>
                    </div>
 
                    {/* Section matching active member / child registration */}
                    {(registerType === 'member_active' || registerType === 'member_young') && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Catégorie d'âge</label>
                          <select 
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                          >
                            <option value="Membres Jeunes (moins de 18 ans)">Jeunes (moins de 18 ans)</option>
                            <option value="Membres Adultes (+18 ans)">Adultes (+18 ans) / Professionnels</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Pôle d’Intérêt Principal</label>
                          <select 
                            value={formData.experience}
                            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                            className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                          >
                            <option value="Sport (Judo & Athlétisme)">Sport d'excellence & Judo</option>
                            <option value="Culture & Arts">Culture, Musique & Créativité</option>
                            <option value="Entrepreneuriat & Emploi">Création de projets & Business</option>
                            <option value="Dons & Solidarité">Soutien social & Communautaire</option>
                          </select>
                        </div>
                      </div>
                    )}
 
                    {/* Section matching volunteer mission selection */}
                    {registerType === 'volunteer' && (
                      <div>
                        <label className="block text-xs font-mono tracking-wider uppercase text-gray-400 mb-1">Secteur de mission bénévole</label>
                        <select 
                          value={formData.volunteerMission}
                          onChange={(e) => setFormData({ ...formData, volunteerMission: e.target.value })}
                          className="w-full bg-judo-black border border-gray-800 rounded-lg px-4 py-2.5 text-white text-sm focus:border-judo-red focus:outline-none transition-colors"
                        >
                          <option value="Mentorat & Éducation">Soutien scolaire et mentorat des jeunes</option>
                          <option value="Logistique Événementielle">Aide pratique aux forums et salons de quartier</option>
                          <option value="Rayonnement & Communication">Prise de vue, réseaux sociaux et récits d’impact</option>
                          <option value="Relations Publiques">Accueil, partenariats et logistique générale</option>
                        </select>
                      </div>
                    )}
 
                    <div className="flex items-start gap-2 pt-2">
                      <input 
                        type="checkbox" 
                        id="terms-checkbox"
                        required
                        checked={formData.terms}
                        onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                        className="mt-1 accent-judo-red rounded focus:ring-judo-red"
                      />
                      <label htmlFor="terms-checkbox" className="text-xs text-gray-450 leading-snug">
                        J'accepte d'adhérer à l'éthique et à la charte citoyenne de l'ASBL LELO YA BISO (Solidarité, Courage, Éducation, Respect de l'identité et Partage).
                      </label>
                    </div>
 
                    <div className="border-t border-gray-850 pt-4 flex justify-between items-center gap-4">
                      <p className="text-[11px] text-gray-400">
                        *(champs obligatoires)
                      </p>
                      <button 
                        type="submit"
                        disabled={loading}
                        className="bg-judo-red hover:bg-judo-red-dark text-white font-semibold px-6 py-2.5 rounded-lg flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer disabled:opacity-50"
                      >
                        {loading ? (
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <span>Confirmer l'inscription</span>
                        )}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-4"
                >
                  <div className="inline-flex p-3 bg-green-500/10 border border-green-500/30 rounded-full text-green-500 mb-2 animate-bounce">
                    <CheckCircle2 size={40} />
                  </div>
                  <h4 className="font-display text-xl font-bold text-white">Félicitations pour votre adhésion !</h4>
                  <p className="text-gray-300 max-w-sm mx-auto text-sm leading-relaxed">
                    Cher(e) <strong className="text-white">{formData.firstName} {formData.lastName}</strong>, votre pré-inscription à LELO YA BISO a bien été prise en compte !
                  </p>
                  
                  {registerType === 'volunteer' ? (
                    <p className="text-xs text-judo-gold bg-judo-charcoal border border-judo-gold/20 p-2.5 rounded-lg inline-block">
                      Missions : {formData.volunteerMission}
                    </p>
                  ) : registerType === 'competition' ? (
                    <p className="text-xs text-judo-gold bg-judo-charcoal border border-judo-gold/20 p-2.5 rounded-lg inline-block">
                      Félicitations ! Votre pass de participation pour <strong className="text-white">{eventTitle || "l'activité Lelo ya Biso"}</strong> est validé.
                    </p>
                  ) : (
                    <div className="p-3 bg-white/5 border border-gray-800 rounded-xl max-w-sm mx-auto space-y-1.5 text-xs text-left">
                      <p className="font-bold border-b border-gray-800 pb-1.5 flex justify-between">
                        <span>Fiche Membre LELO YA BISO</span>
                        <span className="text-judo-red font-mono">STATUT: REÇU</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-gray-400">Participant :</span>
                        <span className="text-white">{formData.firstName} {formData.lastName}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-gray-400">Pôle principal :</span>
                        <span className="text-white">{formData.experience || "Multisports & Culture"}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-gray-400">Prestation :</span>
                        <span className="text-white font-semibold">Accès Programmes ASBL 2026</span>
                      </p>
                    </div>
                  )}

                  <p className="text-xs text-gray-450 leading-tight">
                    Un email explicatif contenant les instructions de validation physique ou d'échange collectif vous a été transmis à <span className="text-white font-mono">{formData.email}</span>.
                  </p>
                  
                  <div className="pt-4">
                    <button 
                      onClick={onClose}
                      className="bg-judo-red hover:bg-judo-red-dark text-white px-6 py-2.5 rounded-xl font-semibold transition-colors text-sm cursor-pointer"
                    >
                      D'accord, merci
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
