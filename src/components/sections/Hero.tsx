'use client'

import { useState, useEffect } from 'react'
import { Calendar, Phone, Waves, Sun, Shield } from 'lucide-react'

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="home" className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0f1a]">
      
      {/* Dynamic Parallax Background */}
      <div 
        className="absolute inset-0 z-0 transition-transform duration-200 ease-out"
        style={{ transform: `translateY(${scrollY * 0.4}px) scale(${1 + scrollY * 0.0005})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/30 to-[#0a0f1a] z-10"></div>
        <img
          src="/resort-hero.jpg" 
          alt="Florentina Infinity Resort"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main Content Container - Added pt-20 to push content down from Navbar */}
      <div className="relative z-10 text-center px-6 max-w-7xl mx-auto pt-20">
        
        {/* Animated Location Tag - Increased mb-12 for better separation */}
        <div className="mb-10 opacity-0 animate-fade-in-up">
          <div className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-2 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
            <span className="text-white text-[10px] uppercase tracking-[0.4em] font-bold">Santo Domingo, Nueva Ecija</span>
          </div>
        </div>

        {/* Editorial Heading */}
        <div className="space-y-4 mb-8">
          <h1 className="text-6xl md:text-[100px] font-serif text-white leading-[0.9] tracking-tighter opacity-0 animate-fade-in-up delay-200">
            Escape to <br />
            <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-white to-sky-200">
              Infinity
            </span>
          </h1>
        </div>

        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed mb-12 opacity-0 animate-fade-in-up delay-700">
          Where the horizon meets the water. Experience the Philippines' premier destination for wave-pool luxury and family sanctuary.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 opacity-0 animate-fade-in-up delay-1000">
          <a href="#contact" className="group relative overflow-hidden bg-white text-slate-900 px-10 py-4 rounded-full font-black uppercase tracking-[0.2em] text-[10px] transition-all hover:scale-105 shadow-xl">
            <span className="relative z-10 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Book Reservation
            </span>
            <div className="absolute inset-0 bg-sky-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </a>
          
          <a href="tel:09675173928" className="group flex items-center space-x-3 text-white px-8 py-4 rounded-full font-bold uppercase tracking-[0.2em] text-[10px] transition-all hover:text-sky-300">
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-sky-400 group-hover:bg-sky-400/10 transition-all">
              <Phone className="w-4 h-4" />
            </div>
            <span>Talk to Concierge</span>
          </a>
        </div>
      </div>

      {/* Feature Cards - Hidden on small mobile to prevent overlap with Discover */}
      <div className="relative z-10 hidden sm:grid grid-cols-3 gap-6 mt-20 w-full max-w-5xl mx-auto px-6 opacity-0 animate-fade-in-up delay-[1200ms]">
          {[
            { icon: <Waves />, title: "Wave Pool", desc: "Ocean-grade waves" },
            { icon: <Sun />, title: "UV Protected", desc: "Curated shaded areas" },
            { icon: <Shield />, title: "Safe Haven", desc: "Expert lifeguard team" },
          ].map((item, i) => (
            <div key={i} className="group p-6 rounded-3xl bg-white/[0.03] backdrop-blur-md border border-white/5 hover:border-white/20 transition-all duration-500">
              <div className="w-10 h-10 bg-sky-500/10 text-sky-400 rounded-xl flex items-center justify-center mb-4 group-hover:bg-sky-500 group-hover:text-white transition-all">
                {item.icon}
              </div>
              <h3 className="text-white font-serif text-lg mb-1">{item.title}</h3>
              <p className="text-slate-400 text-[10px] tracking-wide uppercase">{item.desc}</p>
            </div>
          ))}
      </div>

      {/* FIXED: Discover Scroll Indicator Positioning (Bottom Right) */}
      <div className="absolute bottom-10 right-10 z-20 flex flex-col items-end gap-3 group">
        <span className="text-[9px] uppercase tracking-[0.5em] text-white/40 group-hover:text-sky-400 transition-colors duration-300">
          Discover
        </span>
        
        {/* Container for the line to ensure it stays aligned to the right under the text */}
        <div className="flex justify-end pr-[2px]"> 
          <div className="w-[1px] h-12 bg-gradient-to-b from-sky-500/50 to-transparent relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-white animate-scroll-line"></div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scroll-line {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-scroll-line { animation: scroll-line 2s infinite ease-in-out; }
      `}</style>
    </section>
  )
}