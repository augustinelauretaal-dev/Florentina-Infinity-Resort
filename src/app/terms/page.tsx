'use client'

import { FileText, Shield, Users, AlertTriangle, Clock, CheckCircle, XCircle, ChevronLeft, MapPin, Phone, Mail } from 'lucide-react'
import Link from 'next/link'
import { motion, useScroll, useSpring } from 'framer-motion'

export default function TermsOfService() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-sky-100">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sky-500 origin-left z-[1000]" style={{ scaleX }} />

      <div className="max-w-4xl mx-auto px-6 py-20">
        
        {/* Navigation */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="mb-12">
          <Link href="/" className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-sky-600 transition-colors">
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Return to Homepage
          </Link>
        </motion.div>

        {/* Header */}
        <header className="text-center mb-24">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-20 h-20 bg-white shadow-xl shadow-sky-500/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 border border-sky-50"
          >
            <FileText className="w-10 h-10 text-sky-500" />
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-6xl font-serif text-slate-900 mb-6 tracking-tight"
          >
            Terms of <span className="italic font-light text-sky-600">Service</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg font-light max-w-lg mx-auto"
          >
            The framework for a safe and exceptional experience at Florentina Infinity Resort.
          </motion.p>
        </header>

        <div className="space-y-20">
          
          {/* Agreement Card */}
          <section className="relative">
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-sky-500 mb-6">Introduction</h2>
            <div className="bg-white rounded-[2rem] p-10 shadow-sm border border-slate-100 italic font-serif text-xl text-slate-700 leading-relaxed">
              "By entering our sanctuary, you agree to uphold the standards of conduct and safety outlined in this agreement."
            </div>
          </section>

          {/* Rules & Regs with Status Tags */}
          <section>
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-sky-500 mb-6">Resort Rules</h2>
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="flex items-center gap-3 text-xl font-serif text-slate-900 mb-8">
                    <CheckCircle className="w-6 h-6 text-emerald-500" />
                    Guest Conduct
                  </h3>
                  <ul className="space-y-6">
                    {[
                      "Respectful engagement with staff and peers",
                      "Adherence to posted facility instructions",
                      "Proper swimwear in all pool areas"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4 group">
                        <span className="text-emerald-500/40 font-serif italic">0{i+1}</span>
                        <p className="text-sm text-slate-600 font-light leading-relaxed">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="flex items-center gap-3 text-xl font-serif text-slate-900 mb-8">
                    <XCircle className="w-6 h-6 text-rose-500" />
                    Prohibited
                  </h3>
                  <ul className="space-y-6">
                    {[
                      "Excessive noise or disruptive speakers",
                      "Smoking outside of designated zones",
                      "Glassware in or around the pool vicinity"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4 group">
                        <span className="text-rose-500/40 font-serif italic">0{i+1}</span>
                        <p className="text-sm text-slate-600 font-light leading-relaxed">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Cancellation Policy with Visual Grid */}
          <section className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-sky-400 text-[10px] uppercase tracking-[0.4em] font-black mb-10">Booking & Cancellations</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                {[
                  { days: "7+ Days", refund: "100%", sub: "Full Refund" },
                  { days: "3-6 Days", refund: "50%", sub: "Partial Deposit" },
                  { days: "< 3 Days", refund: "0%", sub: "Non-refundable" }
                ].map((tier, i) => (
                  <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl text-center">
                    <p className="text-slate-400 text-[10px] uppercase tracking-widest mb-2">{tier.days}</p>
                    <p className="text-3xl font-serif mb-1">{tier.refund}</p>
                    <p className="text-[10px] text-sky-400 font-bold uppercase">{tier.sub}</p>
                  </div>
                ))}
              </div>
              <p className="text-slate-400 text-sm font-light leading-relaxed max-w-2xl">
                <AlertTriangle className="w-4 h-4 inline mr-2 text-amber-500" />
                <strong className="text-slate-200">Force Majeure:</strong> In the event of extreme weather or natural disasters, we offer flexible rescheduling or full reimbursement.
              </p>
            </div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-[80px] -mb-32 -mr-32" />
          </section>

          {/* Contact Details Grid */}
          <section>
            <h2 className="text-[10px] uppercase tracking-[0.4em] font-black text-sky-500 mb-6">Inquiries & Disputes</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100">
                <Phone className="w-5 h-5 text-sky-500 mb-4" />
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Call Support</p>
                <p className="text-sm font-bold text-slate-900">0967 517 3928</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100">
                <Mail className="w-5 h-5 text-sky-500 mb-4" />
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Email Inquiries</p>
                <p className="text-sm font-bold text-slate-900">info@florentinaresort.com</p>
              </div>
              <div className="bg-white p-8 rounded-[2rem] border border-slate-100">
                <MapPin className="w-5 h-5 text-sky-500 mb-4" />
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Jurisdiction</p>
                <p className="text-sm font-bold text-slate-900">Nueva Ecija, PH</p>
              </div>
            </div>
          </section>

        </div>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-slate-200 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">
             © 2026 Florentina Infinity Resort — Integrity in Service
          </p>
        </footer>
      </div>
    </div>
  )
}