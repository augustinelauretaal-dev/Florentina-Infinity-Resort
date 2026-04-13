'use client'

import { motion } from 'framer-motion'
import { 
  MapPin, Phone, Clock, Navigation, 
  Car, Bus, ExternalLink, Globe, 
  Compass, ArrowUpRight 
} from 'lucide-react'

export default function Location() {
  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] as const } 
    }
  }

  return (
    <section id="location" className="py-32 bg-[#fafafa] font-sans relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-sky-500/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Editorial Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12"
        >
          <div className="max-w-2xl">
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-sky-600 font-black mb-6 flex items-center gap-3">
              <Compass className="w-3 h-3" /> The Destination
            </h2>
            <h3 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.1] tracking-tighter">
              Journey to <br />
              <span className="italic font-light text-slate-500">Santo Domingo</span>
            </h3>
          </div>
          <div className="relative p-6 border-l border-slate-200 max-w-sm">
             <p className="text-slate-500 text-lg font-light leading-relaxed">
               Nestled in the lush heart of Nueva Ecija, our sanctuary offers a seamless escape from the city, just off the Maharlika Highway.
             </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Information & Travel Intel Column */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* The Main Contact Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] p-10 shadow-xl shadow-slate-200/50 border border-slate-100"
            >
              <div className="space-y-10">
                {/* Address */}
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500">
                    <MapPin className="w-5 h-5 text-sky-600 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Location</h4>
                    <p className="text-slate-900 font-serif text-xl leading-snug">
                      Baloc, Santo Domingo <br />
                      Nueva Ecija, 3133
                    </p>
                  </div>
                </div>

                {/* Concierge */}
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-slate-900 group-hover:text-white transition-all duration-500">
                    <Phone className="w-5 h-5 text-slate-600 group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Concierge</h4>
                    <a href="tel:09675173928" className="text-slate-900 font-serif text-xl block hover:text-sky-500 transition-colors">
                      +63 967 517 3928
                    </a>
                    <button className="mt-3 flex items-center gap-2 text-sky-600 text-[10px] font-black uppercase tracking-widest hover:gap-3 transition-all">
                      Live Chat Assistance <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-sky-600" />
                  </div>
                  <div className="w-full">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Resort Hours</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-light">Daily Access</span>
                        <span className="font-bold text-slate-900 uppercase tracking-tighter">8 AM — 10 PM</span>
                      </div>
                      <div className="w-full h-px bg-slate-50" />
                      <div className="flex justify-between items-center text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                        <span>Night Session</span>
                        <span>Starts 5 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Travel Intel Bento */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-900 rounded-[3rem] p-10 text-white relative overflow-hidden group"
            >
              <h4 className="text-2xl font-serif mb-8 italic text-sky-400">Travel Protocol</h4>
              <div className="space-y-8 relative z-10">
                <div className="flex gap-5">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-sky-500/50 transition-colors">
                    <Car className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <strong className="text-white block mb-1 text-[11px] font-black uppercase tracking-[0.1em]">Via NLEX / SCTEX</strong>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">
                      2.5 hours from Metro Manila. Take the Tarlac exit towards Maharlika Highway.
                    </p>
                  </div>
                </div>
                <div className="flex gap-5">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-sky-500/50 transition-colors">
                    <Bus className="w-5 h-5 text-sky-400" />
                  </div>
                  <div>
                    <strong className="text-white block mb-1 text-[11px] font-black uppercase tracking-[0.1em]">Public Transport</strong>
                    <p className="text-slate-400 text-sm font-light leading-relaxed">
                      Board San Jose bound buses (Cisco/Baliwag). Alight at Baloc—trikes are available 24/7.
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-40 h-40 bg-sky-500/10 blur-[60px] rounded-full" />
            </motion.div>
          </div>

          {/* Map Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-7 h-full min-h-[600px] relative"
          >
            <div className="h-full w-full rounded-[4rem] overflow-hidden border-[12px] border-white shadow-2xl relative group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15383.955554522923!2d120.8711488!3d15.5843072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3396da1417088b9b%3A0x6b4c3e8a7183e89c!2sFlorentina%20Infinity%20Resort!5e0!3m2!1sen!2sph!4v1709400000000!5m2!1sen!2sph"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[0.2] contrast-[1.1] brightness-[0.95] group-hover:grayscale-0 transition-all duration-1000"
              />
              
              {/* Map UI Overlay */}
              <div className="absolute top-8 left-8 right-8 flex justify-between items-start pointer-events-none">
                <div className="bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-lg border border-white/20">
                  <p className="text-[10px] font-black uppercase tracking-widest text-sky-600 mb-1">Status</p>
                  <p className="text-xs text-slate-800 font-bold flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Resort Open Today
                  </p>
                </div>
                <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-xl">
                  <Globe className="w-5 h-5 text-sky-400" />
                </div>
              </div>

              {/* Navigation Floating Button */}
              <div className="absolute bottom-8 left-8 right-8 flex justify-center">
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Florentina+Infinity+Resort+Baloc+Santo+Domingo+Nueva+Ecija"
                  target="_blank"
                  className="bg-slate-900 text-white px-10 py-5 rounded-2xl flex items-center gap-4 group pointer-events-auto hover:bg-sky-600 transition-all duration-500 shadow-2xl active:scale-95"
                >
                  <Navigation className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <div className="text-left">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-50 leading-none mb-1">Start Journey</p>
                    <p className="text-sm font-bold leading-none">Open in Google Maps</p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Final Planning CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 text-center"
        >
          <div className="bg-sky-500 rounded-[4rem] p-16 md:p-24 text-white relative overflow-hidden shadow-[0_40px_100px_-20px_rgba(14,165,233,0.4)]">
             <div className="relative z-10 max-w-2xl mx-auto">
                <h3 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">Coordinate Your <br /><span className="italic font-light text-sky-100">Arrival</span></h3>
                <p className="text-sky-50 text-lg font-light mb-12 leading-relaxed">
                  For corporate events or large family gatherings, our concierge can assist with shuttle coordination and parking reservations.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <a
                    href="tel:09675173928"
                    className="bg-white text-slate-900 px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-[11px] hover:bg-slate-900 hover:text-white transition-all shadow-xl"
                  >
                    Direct Guidance
                  </a>
                  <a
                    href="#contact"
                    className="bg-sky-600/40 backdrop-blur-md border border-white/20 text-white px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-[11px] hover:bg-white hover:text-slate-900 transition-all"
                  >
                    Secure Booking
                  </a>
                </div>
             </div>
             {/* Decorative SVG Patterns */}
             <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
             <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-950/10 rounded-full translate-y-1/2 -translate-x-1/4 pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}