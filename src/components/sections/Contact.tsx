'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Phone, Mail, MapPin, Clock, Send, 
  Calendar, MessageCircle, CheckCircle, 
  ChevronRight, Sparkles, ShieldCheck, 
  ArrowRight
} from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    inquiryType: 'booking'
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section id="contact" className="py-32 bg-[#fafafa] font-sans relative overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute -top-[10%] -right-[10%] w-[40%] h-[40%] bg-sky-50 rounded-full blur-[120px] opacity-60" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl"
          >
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-sky-600 font-black mb-6 flex items-center gap-3">
              <Sparkles className="w-3 h-3" /> Reservations & Inquiries
            </h2>
            <h3 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.1] tracking-tighter">
              Begin Your <br />
              <span className="italic font-light text-slate-500">Infinity Experience</span>
            </h3>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-slate-500 text-lg max-w-sm font-light leading-relaxed border-l border-slate-200 pl-8"
          >
            Our concierge team is available daily to orchestrate your weekend getaway or milestone celebration.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20">
          
          {/* Contact Form Portal */}
          <div className="lg:col-span-7">
            <motion.div 
              layout
              className="bg-white rounded-[3.5rem] p-8 md:p-16 shadow-2xl shadow-slate-200/60 border border-slate-100 relative"
            >
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-24 h-24 bg-sky-500 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-xl shadow-sky-200 rotate-3">
                      <CheckCircle className="w-12 h-12 text-white" />
                    </div>
                    <h4 className="text-3xl font-serif text-slate-900 mb-4 tracking-tight">Request Received</h4>
                    <p className="text-slate-500 font-light max-w-xs mx-auto leading-relaxed">
                      Our concierge will reach out to you within 24 hours to finalize your arrangements.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="mt-10 text-[10px] font-black uppercase tracking-widest text-sky-600 hover:text-slate-900 transition-colors"
                    >
                      Send another inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit} 
                    className="space-y-10"
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Service Required</label>
                        <div className="relative group">
                          <select
                            name="inquiryType"
                            value={formData.inquiryType}
                            onChange={handleInputChange}
                            className="w-full bg-slate-50 border-none rounded-2xl px-6 py-5 text-slate-900 font-medium focus:ring-2 focus:ring-sky-500 transition-all appearance-none cursor-pointer"
                          >
                            <option value="booking">Resort Booking</option>
                            <option value="event">Private Event / Wedding</option>
                            <option value="general">General Inquiry</option>
                          </select>
                          <ChevronRight className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover:text-sky-500 transition-colors rotate-90" />
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          placeholder="Your Name"
                          className="w-full bg-slate-50 border-none rounded-2xl px-6 py-5 text-slate-900 font-medium placeholder:text-slate-300 focus:ring-2 focus:ring-sky-500 transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          placeholder="09XX XXX XXXX"
                          className="w-full bg-slate-50 border-none rounded-2xl px-6 py-5 text-slate-900 font-medium placeholder:text-slate-300 focus:ring-2 focus:ring-sky-500 transition-all"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          placeholder="hello@example.com"
                          className="w-full bg-slate-50 border-none rounded-2xl px-6 py-5 text-slate-900 font-medium placeholder:text-slate-300 focus:ring-2 focus:ring-sky-500 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Message</label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        placeholder="How can we make your stay exceptional?"
                        className="w-full bg-slate-50 border-none rounded-3xl px-6 py-5 text-slate-900 font-medium placeholder:text-slate-300 focus:ring-2 focus:ring-sky-500 transition-all resize-none"
                      />
                    </div>

                    <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="flex items-center gap-3 text-slate-400">
                        <ShieldCheck className="w-5 h-5 text-sky-500" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Secure Data Encryption</span>
                      </div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full md:w-auto bg-slate-900 text-white px-14 py-6 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] hover:bg-sky-600 transition-all shadow-xl disabled:opacity-50 flex items-center justify-center gap-4 group hover:scale-[1.02] active:scale-95"
                      >
                        {isSubmitting ? (
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                          <>
                            <span>Send Inquiry</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Side Intelligence Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="space-y-12">
              
              {/* Status Indicator */}
              <div className="flex items-center gap-4 px-6 py-3 bg-white rounded-full border border-slate-100 shadow-sm w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Concierge Online</span>
              </div>

              {/* Contact Methods */}
              <div className="grid grid-cols-1 gap-6">
                {[
                  { icon: <Phone />, label: "Voice", val: "0967 517 3928", link: "tel:09675173928", sub: "Available 8am — 10pm" },
                  { icon: <MessageCircle />, label: "Messenger", val: "@florentinainfinityresort", link: "https://facebook.com/florentinainfinityresort", sub: "Fastest response time" }
                ].map((item, i) => (
                  <motion.a 
                    key={i} 
                    href={item.link}
                    whileHover={{ x: 10 }}
                    className="group flex items-center gap-8 p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm transition-all"
                  >
                    <div className="w-16 h-16 bg-slate-50 text-slate-900 rounded-2xl flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-all duration-500">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">{item.label}</p>
                      <p className="text-xl font-serif text-slate-900 group-hover:text-sky-600 transition-colors">{item.val}</p>
                      <p className="text-[10px] text-slate-400 mt-1 italic">{item.sub}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Quick Links Card */}
              <div className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden">
                <h4 className="text-xl font-serif italic text-sky-400 mb-6">Guest Resources</h4>
                <div className="grid grid-cols-1 gap-4 relative z-10">
                  <a href="#location" className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                    <span className="text-xs font-bold uppercase tracking-widest">Arrival Guide</span>
                    <ChevronRight className="w-4 h-4 text-sky-500 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href="#pricing" className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors group">
                    <span className="text-xs font-bold uppercase tracking-widest">Current Rates</span>
                    <ChevronRight className="w-4 h-4 text-sky-500 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
                {/* Visual Decoration */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-sky-500/10 rounded-full blur-2xl" />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}