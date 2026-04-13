'use client'

import { useState, useEffect, useRef } from 'react'
import { 
  Waves, Home, ShoppingCart, Shield, Car, Users, Sun, Coffee, 
  CheckCircle2, ArrowRight, Sparkles 
} from 'lucide-react'

// Lightweight hook for scroll reveal animations (reused for consistency)
function useScrollReveal() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

export default function Amenities() {
  const headerReveal = useScrollReveal()
  const gridReveal = useScrollReveal()
  const bentoReveal = useScrollReveal()
  const ctaReveal = useScrollReveal()

  const amenities = [
    {
      icon: <Waves className="w-5 h-5" />,
      title: "Wave Pool",
      description: "Experience the rhythm of the ocean with our signature, state-of-the-art wave patterns.",
    },
    {
      icon: <Home className="w-5 h-5" />,
      title: "Private Cottages",
      description: "Bespoke, spacious retreats designed for intimate groups and family bonding.",
    },
    {
      icon: <Sun className="w-5 h-5" />,
      title: "Shaded Pools",
      description: "Architecturally designed swimming areas completely protected from direct UV exposure.",
    },
    {
      icon: <ShoppingCart className="w-5 h-5" />,
      title: "Mini Boutique",
      description: "A curated selection of premium snacks, refreshments, and swimming essentials.",
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Safe Haven",
      description: "Certified professional lifeguards on active duty to ensure absolute peace of mind.",
    },
    {
      icon: <Car className="w-5 h-5" />,
      title: "Secure Parking",
      description: "Expansive, continuously monitored parking facilities exclusive to our resort guests.",
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Refined Suites",
      description: "Pristine, meticulously maintained shower facilities and premium comfort rooms.",
    },
    {
      icon: <Coffee className="w-5 h-5" />,
      title: "Lounge Areas",
      description: "Dedicated, elegantly furnished spaces for dining and relaxation under the shade.",
    }
  ]

  return (
    <section id="amenities" className="py-32 bg-white font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Editorial Header */}
        <div 
          ref={headerReveal.ref}
          className={`flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10 transition-all duration-1000 transform ${
            headerReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="max-w-2xl relative">
            <div className="absolute -left-6 top-2 w-1 h-12 bg-sky-500 rounded-full hidden md:block" />
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-sky-600 font-bold mb-6 flex items-center gap-3">
              <Sparkles className="w-3 h-3" /> Our Facilities
            </h2>
            <h3 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.05] tracking-tighter">
              Crafted for <br />
              <span className="italic font-light text-slate-500">Comfort & Joy</span>
            </h3>
          </div>
          <p className="text-slate-500 text-lg max-w-sm font-light leading-relaxed border-l border-slate-200 pl-6">
            From thrilling waves to quiet retreats, we provide every meticulous detail needed for a world-class escape in Nueva Ecija.
          </p>
        </div>

        {/* Premium Amenities Grid */}
        <div 
          ref={gridReveal.ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16 transition-all duration-1000 delay-200 transform ${
            gridReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-900 group-hover:bg-sky-500 group-hover:text-white group-hover:border-sky-500 group-hover:scale-110 transition-all duration-500 mb-6 shadow-sm">
                {amenity.icon}
              </div>
              <h3 className="text-xl font-serif text-slate-900 mb-3 group-hover:text-sky-600 transition-colors duration-300">
                {amenity.title}
              </h3>
              <p className="text-slate-500 font-light text-sm leading-relaxed">
                {amenity.description}
              </p>
              
              {/* Subtle hover line */}
              <div className="absolute -bottom-6 left-0 w-0 h-[1px] bg-sky-200 group-hover:w-full transition-all duration-700 ease-out"></div>
            </div>
          ))}
        </div>

        {/* Elevated Feature Bento Box */}
        <div 
          ref={bentoReveal.ref}
          className={`mt-32 grid grid-cols-1 lg:grid-cols-12 gap-6 transition-all duration-1000 delay-300 transform ${
            bentoReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          {/* Main Feature Text */}
          <div className="lg:col-span-7 bg-slate-900 rounded-[2.5rem] p-10 md:p-16 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-4xl md:text-5xl font-serif mb-6 leading-tight tracking-tight">
                Why Florentina <span className="italic font-light text-sky-300">Infinity?</span>
              </h4>
              <p className="text-slate-400 text-lg font-light mb-12 max-w-lg leading-relaxed">
                We masterfully blend safety with excitement, ensuring that while you enjoy our signature pools, our professional staff looks after every unseen detail.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "Family-centric atmosphere",
                  "Professional Safety Teams",
                  "Flexible Event Packages",
                  "Pristine Pool Maintenance"
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className="w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-sky-400" />
                    </div>
                    <span className="text-slate-200 text-sm font-light tracking-wide">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Ambient Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-900/20 to-transparent pointer-events-none" />
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-sky-500/10 blur-[100px] rounded-full group-hover:bg-sky-500/20 transition-colors duration-1000"></div>
          </div>

          {/* Stats Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6">
            {[
              { value: "8+", label: "Pool Types", bg: "bg-slate-50", text: "text-slate-900" },
              { value: "24/7", label: "Safety Duty", bg: "bg-sky-50", text: "text-sky-600" },
              { value: "50+", label: "Cottages", bg: "bg-slate-900", text: "text-sky-400", isDark: true },
              { value: "100+", label: "Car Spaces", bg: "bg-white border border-slate-200", text: "text-slate-900" }
            ].map((stat, i) => (
              <div 
                key={i} 
                className={`${stat.bg} rounded-[2.5rem] p-8 flex flex-col justify-center items-center text-center group hover:-translate-y-1 transition-transform duration-500`}
              >
                <span className={`text-4xl font-serif ${stat.text} mb-2 group-hover:scale-110 transition-transform duration-500`}>
                  {stat.value}
                </span>
                <span className={`text-[10px] uppercase tracking-[0.2em] font-bold ${stat.isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div 
          ref={ctaReveal.ref}
          className={`mt-32 text-center pt-16 border-t border-slate-100 transition-all duration-1000 delay-400 transform ${
            ctaReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <p className="text-slate-400 font-serif italic text-xl mb-6">Need specific details for your group event?</p>
          <a
            href="#contact"
            className="inline-flex items-center space-x-4 text-slate-900 font-bold uppercase tracking-[0.2em] text-[11px] group"
          >
            <span className="relative overflow-hidden pb-1">
              Inquire for Events
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-slate-900 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
            </span>
            <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-all duration-300">
              <ArrowRight className="w-4 h-4" />
            </div>
          </a>
        </div>
        
      </div>
    </section>
  )
}