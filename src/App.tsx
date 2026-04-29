/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Shield, 
  MapPin, 
  Globe, 
  Scale, 
  Users, 
  Newspaper, 
  Mail, 
  ArrowRight,
  Menu,
  X,
  Play
} from "lucide-react";
import { useState } from "react";

const PILLARS = [
  {
    icon: <Shield className="w-8 h-8 text-gold" />,
    title: "National Sovereignty",
    description: "Upholding the divine rights of a self-governing people through strength and unity."
  },
  {
    icon: <Users className="w-8 h-8 text-gold" />,
    title: "True Representation",
    description: "Every voice is a cornerstone. We champion transparency in governance and local leadership."
  },
  {
    icon: <Scale className="w-8 h-8 text-gold" />,
    title: "Justice & Equality",
    description: "A framework of law that serves the common good and protects the individual."
  }
];

const NEWS = [
  {
    date: "April 28, 2026",
    category: "Policy",
    title: "New Economic Corridor Proposed for Manhattan District",
    image: "https://picsum.photos/seed/manhattan/800/600"
  },
  {
    date: "April 25, 2026",
    category: "Events",
    title: "Annual Founders' Day Gala to be held at Virginia Drive Headquarters",
    image: "https://picsum.photos/seed/gala/800/600"
  },
  {
    date: "April 20, 2026",
    category: "Announcements",
    title: "Republic Expands Digital Infrastructure for Remote Provinces",
    image: "https://picsum.photos/seed/tech/800/600"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col selection:bg-crimson selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-xl border-b border-white/10 px-6 py-6 transition-all duration-500">
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-crimson flex items-center justify-center rotate-45 group hover:rotate-180 transition-transform duration-700">
              <Shield className="text-white w-6 h-6 -rotate-45 group-hover:rotate-[180deg] transition-transform duration-700" />
            </div>
            <span className="font-serif text-white uppercase tracking-[0.4em] font-black text-lg hidden sm:block">
              Republic
            </span>
          </div>
          
          <div className="hidden lg:flex items-center gap-12 font-sans text-[10px] uppercase tracking-[0.4em] text-white/60 font-bold">
            {["Council", "Edicts", "Districts", "The Forge"].map((item) => (
              <a key={item} href="#" className="hover:text-gold transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            <button className="bg-white text-black px-8 py-3 font-black hover:bg-gold transition-all hover:scale-105 active:scale-95">
              CITIZEN PORTAL
            </button>
          </div>

          <button 
            className="lg:hidden text-white p-2 hover:bg-white/10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed inset-0 z-[60] bg-black p-12 flex flex-col justify-center gap-8 lg:hidden"
        >
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-8 right-8 text-white"><X size={32} /></button>
          {["Council", "Edicts", "Districts", "Archive"].map((item) => (
            <a key={item} href="#" className="text-5xl font-serif text-white uppercase tracking-tighter font-black hover:text-gold transition-colors">{item}</a>
          ))}
        </motion.div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,#3b0000,transparent_70%)]"></div>
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent"></div>
        </div>

        <div className="relative z-10 w-full px-6">
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <span className="inline-block text-gold font-bold uppercase tracking-[0.8em] text-[10px] mb-8 bg-gold/10 px-4 py-2 border border-gold/20">
              ESTABLISHED MMXXVI
            </span>
            <h1 className="text-[15vw] md:text-[18vw] monument-text text-white tracking-[-0.08em] drop-shadow-[0_0_50px_rgba(139,0,0,0.3)]">
              REPUBLIC
            </h1>
            <div className="flex items-center justify-center gap-4 -mt-[2vw]">
              <div className="h-[2px] w-[10vw] bg-crimson"></div>
              <h2 className="text-[5vw] font-serif italic font-light text-gold tracking-widest">
                of America
              </h2>
              <div className="h-[2px] w-[10vw] bg-crimson"></div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8"
          >
            <div className="bg-white/5 backdrop-blur-md brutal-border p-6 max-w-md text-center md:text-left">
              <p className="text-white/70 text-sm leading-relaxed font-light mb-6">
                Redefining sovereignty. Our vision is absolute. Our foundation is unyielding. 
                Welcome to the heart of the new American renaissance.
              </p>
              <div className="flex gap-4">
                <button className="bg-crimson text-white px-8 py-4 font-black uppercase tracking-widest text-xs hover:bg-red-700 transition-all flex items-center gap-2 group">
                  THE PROCLAMATION <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            
            <div className="flex flex-col items-center md:items-start gap-2">
               <div className="flex items-center gap-2 text-white/40 text-[10px] uppercase font-bold tracking-widest">
                <MapPin className="w-3 h-3 text-crimson" /> 
                HQ COORDINATES
               </div>
               <p className="text-white font-serif italic text-2xl">1600 Virginia Avenue</p>
               <p className="text-gold uppercase tracking-[0.3em] font-bold text-[10px]">Manhattan, District 01</p>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-12 left-12 hidden lg:block">
           <div className="rail-text">SOVEREIGNTY • UNITY • POWER</div>
        </div>
        
        <div className="absolute bottom-12 right-12 hidden lg:block text-right">
           <p className="text-white/20 font-serif text-8xl leading-none italic font-black">01</p>
           <p className="text-gold font-bold uppercase tracking-widest text-[10px]">Primary Sector</p>
        </div>
      </header>

      {/* Marquee */}
      <div className="bg-crimson py-4 overflow-hidden border-y border-white/10 whitespace-nowrap">
        <div className="flex animate-marquee-fast min-w-full">
           {Array(10).fill("STRENGTH IN UNITY • ").map((t, i) => (
             <span key={i} className="text-white font-black uppercase tracking-[0.2em] text-xs px-8">{t}</span>
           ))}
        </div>
      </div>

      {/* The Vision Section */}
      <section className="py-40 px-6 relative bg-[#0a0a0a]">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-1 hidden md:block">
             <div className="rail-text">CORE DOCTRINE</div>
          </div>
          
          <div className="md:col-span-5">
             <h2 className="text-8xl md:text-[10rem] monument-text text-white/5 mb-[-2rem] select-none">
                AXIS
             </h2>
             <h3 className="text-5xl font-serif text-white mb-8 relative z-10">
                The Three <span className="text-crimson italic">Unyielding</span> Axioms
             </h3>
             <p className="text-white/50 text-xl leading-relaxed mb-12 font-light">
                We do not ask for liberty. We manifest it. Our governance is built on the reality of human potential and the necessity of absolute order.
             </p>
             <button className="flex items-center gap-4 text-gold group font-bold uppercase tracking-widest text-xs">
                EXPLORE THE DOCTRINE <div className="h-[2px] w-12 bg-gold group-hover:w-20 transition-all duration-500"></div>
             </button>
          </div>

          <div className="md:col-span-6 grid grid-cols-1 gap-4">
             {PILLARS.map((p, i) => (
               <motion.div 
                key={p.title}
                whileHover={{ x: 20 }}
                className="bg-white/5 p-12 brutal-border flex flex-col md:flex-row gap-8 items-start group hover:bg-crimson/10 transition-colors"
               >
                 <span className="text-6xl font-serif italic font-black text-white/10 group-hover:text-crimson transition-colors">0{i+1}</span>
                 <div>
                    <h4 className="text-2xl font-serif uppercase font-bold text-white mb-2">{p.title}</h4>
                    <p className="text-white/40 font-light">{p.description}</p>
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Big Imagery Section */}
      <section className="py-0 relative overflow-hidden h-[80vh] flex items-center bg-black">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1518391846015-55a9cc003b25?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-1000"
            alt="New York Skyline"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="max-w-screen-2xl mx-auto px-6 relative z-10 w-full">
           <div className="max-w-2xl bg-black p-12 border-t-8 border-crimson shadow-[50px_50px_0_0_rgba(139,0,0,0.2)]">
              <h2 className="text-6xl font-serif text-white mb-6 leading-tight">The Citadel of Manhattan</h2>
              <p className="text-white/60 text-lg leading-relaxed mb-8">
                Operating out of 1600 Virginia Avenue, our primary administrative center serves as the neural network for all districts. A monument to progress and structural permanence.
              </p>
              <div className="grid grid-cols-2 gap-8 border-t border-white/20 pt-8">
                <div>
                   <p className="text-gold font-bold text-xs tracking-widest mb-1">CAPACITY</p>
                   <p className="text-2xl font-serif text-white">Full Operational</p>
                </div>
                <div>
                   <p className="text-gold font-bold text-xs tracking-widest mb-1">STATUS</p>
                   <p className="text-2xl font-serif text-white italic">Active</p>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Gazette */}
      <section className="py-40 px-6 bg-[#050505]">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline gap-4 mb-20 border-b border-white/10 pb-12">
            <h2 className="text-[10rem] monument-text text-white tracking-tighter">GAZETTE</h2>
            <p className="text-gold font-bold uppercase tracking-[0.5em] text-xs">Official Dispatches</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-1px bg-white/10 border border-white/10">
            {NEWS.map((item, idx) => (
              <div key={item.title} className="bg-black p-12 hover:bg-crimson group transition-all duration-500 cursor-pointer">
                <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] mb-8 group-hover:text-white/80">{item.date}</p>
                <h3 className="text-3xl font-serif text-white font-bold leading-tight mb-12 group-hover:text-white">{item.title}</h3>
                <div className="flex justify-between items-center mt-auto">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-gold group-hover:text-white">READ DECREE</span>
                   <ArrowRight className="w-6 h-6 text-white transform group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-60 px-6 relative bg-white flex flex-col items-center text-center overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]">
           <h2 className="text-[40vw] monument-text text-black absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">LOYALTY</h2>
        </div>
        
        <div className="relative z-10">
          <span className="text-crimson font-black uppercase tracking-[1em] text-xs mb-12 block">CONVENANT OF THE REPUBLIC</span>
          <h2 className="text-7xl md:text-9xl font-serif text-black uppercase font-black tracking-tighter mb-12">
            JOIN THE <br /><span className="italic text-crimson">ASCENSION</span>
          </h2>
          <p className="max-w-2xl mx-auto text-black/60 text-xl mb-16 font-light">
            Register your status. Gain access to the inner districts. Be the architect of the grand design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch max-w-xl mx-auto w-full">
            <input 
              type="text" 
              placeholder="YOUR OFFICIAL IDENTIFIER" 
              className="bg-black text-white px-8 py-6 text-sm font-bold tracking-widest border-none focus:ring-0 w-full"
            />
            <button className="bg-crimson text-white px-12 py-6 font-black uppercase tracking-widest hover:bg-black transition-all">
              ENLIST
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black pt-40 pb-20 px-6 relative">
        <div className="max-w-screen-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-20 mb-40">
            <div className="md:col-span-5">
              <div className="flex items-center gap-4 mb-8">
                <Shield className="text-crimson w-12 h-12" />
                <span className="text-3xl font-serif uppercase font-black text-white tracking-widest">Republic</span>
              </div>
              <p className="text-white/40 text-lg font-light leading-relaxed mb-12 max-w-md">
                The ultimate constitutional authority for the unified districts. 
                Sovereignty is not given. It is commanded.
              </p>
              <div className="flex gap-6 text-white/60">
                 {["FACEBOOK", "X-CITADEL", "REPUBLIC-GRID"].map(tag => (
                   <a key={tag} href="#" className="text-[10px] font-bold tracking-widest hover:text-gold transition-colors">{tag}</a>
                 ))}
              </div>
            </div>
            
            <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
              <div className="space-y-6 text-sm">
                <h4 className="text-gold font-bold uppercase tracking-[0.4em] text-[10px]">DOCTRINE</h4>
                <ul className="space-y-4 text-white/40">
                  <li className="hover:text-white transition-colors cursor-pointer">Legislative Archives</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Citizen Mandates</li>
                  <li className="hover:text-white transition-colors cursor-pointer">District Security</li>
                </ul>
              </div>
              <div className="space-y-6 text-sm">
                <h4 className="text-gold font-bold uppercase tracking-[0.4em] text-[10px]">ADMINISTRATION</h4>
                <ul className="space-y-4 text-white/40">
                  <li className="hover:text-white transition-colors cursor-pointer">HQ Operations</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Public Services</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Resource Allocation</li>
                </ul>
              </div>
              <div className="space-y-6 text-sm">
                <h4 className="text-gold font-bold uppercase tracking-[0.4em] text-[10px]">CONTACT</h4>
                <p className="text-white/40 uppercase">1600 Virginia Avenue<br />Manhattan, District 01</p>
                <p className="text-white/40 font-bold underline cursor-pointer">PRESS@REPUBLIC.US</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/10 pt-20">
            <p className="text-white/20 text-[10px] font-bold uppercase tracking-[0.3em]">
              © MMXXVI REPUBLIC OF AMERICA • ABSOLUTE SOVEREIGNTY
            </p>
            <div className="flex gap-12 text-white/20 text-[10px] font-bold uppercase tracking-widest">
               <a href="#" className="hover:text-white transition-colors">PRIVACY CODES</a>
               <a href="#" className="hover:text-white transition-colors">SECURITY TERMS</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
