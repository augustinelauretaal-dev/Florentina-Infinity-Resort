'use client'

import { motion } from 'framer-motion'
import { 
  Phone, MapPin, Mail, Clock, 
  Users, Shield, Waves, ArrowRight, 
  Globe, ChevronUp, Sparkles, 
  Heart, Anchor
} from 'lucide-react'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#0f172a] text-white font-sans relative overflow-hidden">
      {/* Top Section: Pre-footer CTA */}
      <div className="relative border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif italic mb-3 tracking-tight">Ready for your escape?</h2>
            <p className="text-slate-400 font-light flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-400" /> 
              Experience the finest infinity pool in Santo Domingo.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a 
              href="#contact" 
              className="group flex items-center space-x-3 bg-white text-slate-900 px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all hover:bg-sky-500 hover:text-white shadow-xl"
            >
              <span>Secure Your Reservation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-12">
          
          {/* Brand Essence */}
          <div className="lg:col-span-1 space-y-8">
            <h3 className="text-2xl font-serif tracking-tighter">
              FLORENTINA <span className="text-sky-400 italic font-light">Infinity</span>
            </h3>
            <p className="text-slate-400 leading-relaxed font-light text-sm">
              A premium sanctuary in Nueva Ecija designed for those who appreciate the art of relaxation and the clarity of water.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/florentinainfinityresort"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-2xl bg-slate-800/50 border border-slate-700 flex items-center justify-center hover:bg-sky-500 hover:border-sky-400 transition-all group"
              >
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  className="w-5 h-5 text-slate-400 group-hover:text-white"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-2xl bg-slate-800/50 border border-slate-700 flex items-center justify-center hover:bg-sky-500 hover:border-sky-400 transition-all group"
              >
                <Globe className="w-5 h-5 text-slate-400 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* Navigation Matrix */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-black mb-8 text-sky-500">Navigation</h4>
            <ul className="grid grid-cols-1 gap-4">
              {['Home', 'About', 'Amenities', 'Pricing', 'Gallery', 'Location'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-white text-sm font-light transition-all flex items-center group">
                    <span className="w-0 h-px bg-sky-400 transition-all group-hover:w-4 group-hover:mr-3"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connection Points */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-black mb-8 text-sky-500">Connect</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-xl bg-slate-800/50 flex items-center justify-center group-hover:bg-sky-500/20 transition-colors">
                  <Phone className="w-4 h-4 text-sky-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Inquiries</p>
                  <a href="tel:09675173928" className="text-slate-300 text-sm hover:text-white transition-colors">0967 517 3928</a>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-slate-800/50 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-sky-400" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Location</p>
                  <span className="text-slate-300 text-sm leading-relaxed">
                    Baloc, Santo Domingo, <br />Nueva Ecija, 3133
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Quality Standards Badges */}
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-black mb-8 text-sky-500">The Standard</h4>
            <div className="space-y-4">
              {[
                { icon: <Shield className="w-4 h-4" />, title: "Safety First", desc: "Certified Lifeguards" },
                { icon: <Anchor className="w-4 h-4" />, title: "Family Focused", desc: "Dedicated Zones" },
                { icon: <Waves className="w-4 h-4" />, title: "Wave Tech", desc: "Luxury Amenities" }
              ].map((badge, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.05] transition-colors group">
                  <div className="text-sky-400 group-hover:scale-110 transition-transform">{badge.icon}</div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">{badge.title}</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800/50 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-light">
            <p>© 2026 Florentina Infinity Resort.</p>
            <span className="w-1 h-1 bg-slate-700 rounded-full" />
            <p className="flex items-center gap-1">Designed with <Heart className="w-3 h-3 text-red-500/50" /> in the Philippines</p>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex space-x-6 text-[10px] font-black uppercase tracking-widest text-slate-500">
              <a href="/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacy</a>
              <a href="/terms" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Terms</a>
            </div>
            
            <button 
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full bg-sky-500 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all shadow-2xl group active:scale-90"
            >
              <ChevronUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />
    </footer>
  )
}