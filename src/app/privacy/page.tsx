'use client'

import { Shield, Eye, Lock, Database, Globe, Mail, ChevronLeft, Calendar } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-sky-100">
      <div className="max-w-4xl mx-auto px-6 py-20">
        
        {/* Back Navigation */}
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-12"
        >
          <Link 
            href="/" 
            className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-sky-600 transition-colors"
          >
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Sanctuary
          </Link>
        </motion.div>

        {/* Header */}
        <header className="text-center mb-20">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 bg-white shadow-xl shadow-sky-500/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 border border-sky-50"
          >
            <Shield className="w-10 h-10 text-sky-500" />
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-6xl font-serif text-slate-900 mb-6 tracking-tight"
          >
            Privacy <span className="italic font-light">Policy</span>
          </motion.h1>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-slate-500 text-lg font-light max-w-lg leading-relaxed">
              Your trust is the foundation of our hospitality. Below is how we protect your digital presence.
            </p>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <Calendar className="w-3 h-3" />
              Effective April 2026
            </div>
          </motion.div>
        </header>

        {/* Content Matrix */}
        <div className="space-y-16">
          
          {/* Commitment */}
          <section className="relative group">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-sky-500 mb-6">Introduction</h2>
            <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-slate-100 group-hover:shadow-xl group-hover:shadow-sky-500/5 transition-all duration-500">
              <h3 className="text-2xl font-serif text-slate-900 mb-4">Our Commitment</h3>
              <p className="text-slate-600 leading-relaxed font-light">
                At Florentina Infinity Resort, we treat your data with the same care we provide our guests. 
                This policy outlines our transparent approach to data collection, usage, and the rigorous 
                security protocols we maintain to ensure your "digital stay" is as secure as your physical one.
              </p>
            </div>
          </section>

          {/* Information Grid */}
          <section>
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-sky-500 mb-6">Data Collection</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center mb-6">
                  <Database className="w-6 h-6 text-sky-500" />
                </div>
                <h3 className="text-xl font-serif text-slate-900 mb-4">Personal Identifiers</h3>
                <ul className="space-y-4">
                  {['Full name & Contact info', 'Booking history & Preferences', 'Secure payment metadata'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-500 font-light">
                      <div className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
                  <Globe className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="text-xl font-serif text-slate-900 mb-4">Digital Footprint</h3>
                <ul className="space-y-4">
                  {['IP & Device diagnostics', 'Behavioral site analytics', 'Cookie-based session data'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-slate-500 font-light">
                      <div className="w-1.5 h-1.5 bg-slate-300 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Security Protocols */}
          <section className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden relative">
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-sky-500 rounded-2xl flex items-center justify-center">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-3xl font-serif">Data Protection</h2>
              </div>
              <p className="text-slate-400 leading-relaxed font-light mb-10 max-w-xl">
                We employ enterprise-grade encryption and restricted access control. Your data is stored 
                in isolated environments, monitored 24/7 by our security infrastructure.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { icon: <Eye className="w-4 h-4" />, label: "Encrypted Transmission" },
                  { icon: <Shield className="w-4 h-4" />, label: "Access Minimization" },
                  { icon: <Database className="w-4 h-4" />, label: "Regular Security Audits" },
                  { icon: <Lock className="w-4 h-4" />, label: "Staff Data Privacy Training" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="text-sky-400">{item.icon}</div>
                    <span className="text-sm font-medium tracking-tight text-slate-200">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Abstract background element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[100px] -mr-48 -mt-48" />
          </section>

          {/* Contact & Support */}
          <section className="text-center py-10">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-sky-500 mb-10">Inquiries</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <a href="mailto:privacy@florentinaresort.com" className="group">
                <div className="flex items-center gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm group-hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-500 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email Us</p>
                    <p className="text-sm font-bold text-slate-900">privacy@florentinaresort.com</p>
                  </div>
                </div>
              </a>
              <div className="w-px h-12 bg-slate-200 hidden md:block" />
              <div className="text-left">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Resort Address</p>
                <p className="text-sm font-medium text-slate-600 max-w-[200px]">
                  Baloc, Santo Domingo, <br />Nueva Ecija, 3133 PH
                </p>
              </div>
            </div>
          </section>

        </div>

        {/* Footer Note */}
        <footer className="mt-20 pt-10 border-t border-slate-200 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            © 2026 Florentina Infinity Resort — Integrity in Service
          </p>
        </footer>
      </div>
    </div>
  )
}