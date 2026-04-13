'use client'

import { useEffect, useRef, useState } from 'react'
import { MapPin, Users, Waves, Shield, Sun, Clock, ArrowRight, Sparkles } from 'lucide-react'

// Lightweight hook for scroll reveal animations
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
      { threshold: 0.1 } // Triggers when 10% of the element is visible
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

export default function About() {
  const headerReveal = useScrollReveal()
  const storyReveal = useScrollReveal()
  const featuresReveal = useScrollReveal()
  const ctaReveal = useScrollReveal()

  const features = [
    {
      icon: <Waves className="w-5 h-5" />,
      title: "Signature Wave Pool",
      description: "Experience the rhythm of the ocean with our state-of-the-art wave technology, safely inland."
    },
    {
      icon: <Sun className="w-5 h-5" />,
      title: "Shaded Sanctuaries",
      description: "Elegant, architecturally designed shaded pools and lounging areas for all-day UV comfort."
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Family Traditions",
      description: "Curated environments providing the perfect backdrop for bonding and lasting memories."
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Safety Excellence",
      description: "A highly trained, on-duty professional lifeguard team ensures absolute peace of mind."
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Central Access",
      description: "A premier destination nestled in Baloc, easily reachable from the Maharlika Highway."
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Daily Retreat",
      description: "Open from 8:00 AM to 10:00 PM, providing a perfect escape whether day or night."
    }
  ]

  return (
    <section id="about" className="py-32 bg-[#fafafa] overflow-hidden relative">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Section */}
        <div 
          ref={headerReveal.ref}
          className={`flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10 transition-all duration-1000 transform ${
            headerReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="max-w-2xl relative">
            <div className="absolute -left-6 top-2 w-1 h-12 bg-sky-500 rounded-full hidden md:block" />
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-sky-600 font-bold mb-6 flex items-center gap-3">
              <Sparkles className="w-3 h-3" /> The Destination
            </h2>
            <h3 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.05] tracking-tighter">
              A New Standard for <br />
              <span className="italic font-light text-slate-500">Leisure in Santo Domingo</span>
            </h3>
          </div>
          <p className="text-slate-500 text-lg max-w-md font-light leading-relaxed border-l border-slate-200 pl-6">
            Florentina Infinity Resort blends modern luxury with family-friendly recreation to create an unparalleled sanctuary in Nueva Ecija.
          </p>
        </div>

        {/* Story & Image Spread (Editorial Layout) */}
        <div 
          ref={storyReveal.ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-32 transition-all duration-1000 delay-200 transform ${
            storyReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          {/* Left: Magazine-style Image Spread */}
          <div className="lg:col-span-7 relative group">
            {/* Background Offset Box */}
            <div className="absolute inset-0 bg-slate-200 rounded-2xl transform translate-x-4 translate-y-4 transition-transform duration-500 group-hover:translate-x-6 group-hover:translate-y-6 -z-10" />
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] bg-slate-900">
              <img
                src="/resort-about.jpg" 
                alt="Florentina Infinity Resort Details"
                className="w-full h-full object-cover transform scale-105 group-hover:scale-100 transition-transform duration-1000 ease-out opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent pointer-events-none" />
            </div>

            {/* Floating Glassmorphism Detail Card */}
            <div className="absolute -bottom-10 -right-4 md:-right-10 z-20 bg-white/90 backdrop-blur-xl text-slate-900 p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white max-w-xs transform group-hover:-translate-y-2 transition-transform duration-500">
              <div className="w-12 h-12 bg-sky-50 rounded-full flex items-center justify-center mb-5">
                <MapPin className="w-5 h-5 text-sky-500" />
              </div>
              <p className="font-serif italic text-2xl mb-2">Located in Baloc</p>
              <p className="text-slate-500 text-xs leading-relaxed uppercase tracking-wider">
                The heart of Santo Domingo. Your paradise is closer than you think.
              </p>
            </div>
          </div>

          {/* Right: Narrative Content */}
          <div className="lg:col-span-5 space-y-10 lg:pl-8 mt-12 lg:mt-0">
            <div className="space-y-6">
              <h4 className="text-3xl font-serif text-slate-900">Your Paradise Awaits</h4>
              <p className="text-slate-500 leading-relaxed text-lg font-light">
                Florentina Infinity Resort is more than a pool—it’s an architectural experience. We’ve meticulously designed every corner to provide an atmosphere of deep serenity and refined excitement.
              </p>
              <p className="text-slate-500 leading-relaxed text-lg font-light">
                From our signature <span className="text-slate-900 font-medium border-b border-sky-200">Infinity Experience</span> to our thrilling wave pool, we offer high-end amenities that cater seamlessly to both the adventurous spirit and those seeking a quiet, shaded retreat.
              </p>
            </div>

            <div className="pt-4">
              <a href="#amenities" className="inline-flex items-center space-x-4 text-slate-900 font-bold uppercase tracking-[0.2em] text-[11px] group">
                <span className="relative overflow-hidden pb-1">
                  Discover Amenities
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-slate-900 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
                </span>
                <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div 
          ref={featuresReveal.ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-10 mt-32 transition-all duration-1000 delay-300 transform ${
            featuresReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white p-8 rounded-3xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)] transition-all duration-500 border border-slate-100 hover:border-transparent"
            >
              {/* Decorative subtle background block that appears on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl -z-10" />
              
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-sky-500 mb-8 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-xl font-serif text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-500 leading-relaxed font-light text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Editorial Minimalist CTA */}
        <div 
          ref={ctaReveal.ref}
          className={`mt-32 transition-all duration-1000 delay-400 transform ${
            ctaReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="relative rounded-[2.5rem] overflow-hidden bg-slate-900 py-24 px-8 text-center border border-white/10 group">
            
            {/* Dynamic Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-sky-900/20 to-transparent pointer-events-none" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-[100px] group-hover:bg-sky-500/20 transition-colors duration-1000" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
            
            <div className="relative z-10 max-w-3xl mx-auto">
              <h3 className="text-4xl md:text-6xl font-serif text-white mb-6 tracking-tight">
                Ready for the <span className="italic font-light text-sky-300">Infinity</span> Experience?
              </h3>
              <p className="text-slate-400 mb-12 text-lg md:text-xl font-light max-w-xl mx-auto">
                Secure your spot at Nueva Ecija's premier resort today. Unforgettable memories and absolute relaxation are just a booking away.
              </p>
              <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
                <a
                  href="#contact"
                  className="w-full sm:w-auto bg-white text-slate-900 px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-[11px] hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                >
                  Book Your Visit
                </a>
                <a
                  href="#pricing"
                  className="w-full sm:w-auto bg-transparent border border-white/20 text-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-white/10 hover:border-white/50 transition-all"
                >
                  View Rates
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}