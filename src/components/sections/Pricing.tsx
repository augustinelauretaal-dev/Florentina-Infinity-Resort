'use client'

import { useState, useEffect, useRef } from 'react'
import { Clock, Users, Calendar, Check, ArrowRight, CreditCard, Info, Sparkles, Moon, Shield } from 'lucide-react'

// Reusing the intersection observer for consistency across the site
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

export default function Pricing() {
  const headerReveal = useScrollReveal()
  const cardsReveal = useScrollReveal()
  const infoReveal = useScrollReveal()

  const pricingPlans = [
    {
      name: "Day Swimming",
      price: "150",
      period: "per guest",
      time: "8:00 AM - 5:00 PM",
      features: [
        "Full access to all pools",
        "Wave pool experience",
        "Pristine shower suites",
        "Complimentary parking",
      ],
      notIncluded: [],
      popular: false
    },
    {
      name: "Night Swimming",
      price: "200",
      period: "per guest",
      time: "5:00 PM - 10:00 PM",
      features: [
        "Night lighting ambiance",
        "Full pool access",
        "Wave pool experience",
        "Pristine shower suites",
      ],
      notIncluded: [],
      popular: true,
      icon: <Moon className="w-4 h-4" />
    },
    {
      name: "Private Cottage",
      price: "500",
      period: "per cottage",
      time: "Whole Day",
      features: [
        "Reserved shaded space",
        "Premium seating set",
        "Dedicated power outlets",
        "Fits 8-10 guests",
      ],
      notIncluded: ["Entrance fees not included"],
      popular: false
    },
    {
      name: "Private Events",
      price: "5,000",
      period: "starting rate",
      time: "Custom Hours",
      features: [
        "Exclusive resort access",
        "Event coordination",
        "Integrated sound system",
        "Dedicated service staff",
      ],
      notIncluded: [],
      popular: false
    }
  ]

  return (
    <section id="pricing" className="py-32 bg-[#fafafa] relative overflow-hidden">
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
              <Sparkles className="w-3 h-3" /> Rates & Packages
            </h2>
            <h3 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.05] tracking-tighter">
              Transparent <br />
              <span className="italic font-light text-slate-500">Luxury for Everyone</span>
            </h3>
          </div>
          <p className="text-slate-500 text-lg max-w-sm font-light leading-relaxed border-l border-slate-200 pl-6">
            Premium experiences at competitive rates. Choose the perfect sanctuary escape tailored to your timeline.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div 
          ref={cardsReveal.ref}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24 transition-all duration-1000 delay-200 transform ${
            cardsReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`group relative flex flex-col bg-white rounded-[2.5rem] p-8 transition-all duration-700 border ${
                plan.popular 
                  ? 'border-sky-400 shadow-[0_30px_60px_-15px_rgba(14,165,233,0.15)] scale-105 z-10' 
                  : 'border-slate-100 hover:border-sky-200 hover:shadow-xl'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white px-5 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] shadow-lg flex items-center gap-2">
                  <Sparkles className="w-3 h-3" /> Guest Favorite
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-serif text-slate-900 mb-4 flex items-center gap-2">
                  {plan.name} {plan.icon && <span className="text-sky-500">{plan.icon}</span>}
                </h3>
                <div className="flex items-baseline mb-2">
                  <span className="text-4xl font-serif text-slate-900">₱{plan.price}</span>
                  <span className="ml-2 text-slate-400 text-[10px] uppercase tracking-widest font-bold">/{plan.period}</span>
                </div>
                <div className="inline-flex items-center px-3 py-1 bg-slate-50 rounded-full text-sky-600 text-[10px] font-bold uppercase tracking-wider">
                  <Clock className="w-3 h-3 mr-2" />
                  {plan.time}
                </div>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-slate-500 text-sm font-light leading-snug group-hover:text-slate-700 transition-colors">
                    <div className="w-5 h-5 rounded-full bg-sky-50 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0 group-hover:bg-sky-500 group-hover:text-white transition-all duration-500">
                        <Check className="w-3 h-3" />
                    </div>
                    {feature}
                  </li>
                ))}
                {plan.notIncluded.map((feature, i) => (
                  <li key={i} className="flex items-start text-slate-400 text-[11px] italic font-light pt-2 border-t border-slate-50">
                    <Info className="w-3 h-3 mr-3 mt-0.5 text-slate-300" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all duration-300 ${
                  plan.popular
                    ? 'bg-slate-900 text-white hover:bg-sky-500 shadow-lg hover:scale-[1.02]'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-900 hover:text-white'
                }`}
              >
                Reserve Now
              </button>
            </div>
          ))}
        </div>

        {/* Policy & Payments Bento */}
        <div 
          ref={infoReveal.ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 transition-all duration-1000 delay-300 transform ${
            infoReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="lg:col-span-7 bg-white rounded-[2.5rem] p-10 md:p-12 border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-3xl font-serif text-slate-900 mb-8">Guest Policies</h4>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { icon: <Info />, text: "Rates subject to change on holidays." },
                  { icon: <Users />, text: "Special group rates for 20+ guests." },
                  { icon: <Calendar />, text: "Reservations recommended for peak days." },
                  { icon: <Shield />, text: "Certified lifeguards on duty 24/7." }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-4 group/item">
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-sky-500 group-hover/item:bg-sky-500 group-hover/item:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <p className="text-sm font-light text-slate-600 leading-tight">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            {/* Subtle background graphic */}
            <div className="absolute -bottom-10 -right-10 opacity-[0.03] rotate-12 pointer-events-none">
                <Sparkles className="w-64 h-64 text-slate-900" />
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-900 rounded-[2.5rem] p-10 md:p-12 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-3xl font-serif mb-8 flex items-center gap-3">
                Secure Payments <CreditCard className="w-6 h-6 text-sky-400" />
              </h4>
              <div className="grid grid-cols-2 gap-y-6 gap-x-4 mb-10">
                {['Cash', 'GCash', 'PayMaya', 'Bank Transfer'].map((method) => (
                  <div key={method} className="flex items-center space-x-3 text-slate-300 group/pay">
                    <div className="w-2 h-2 bg-sky-500 rounded-full group-hover/pay:scale-150 transition-transform" />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold">{method}</span>
                  </div>
                ))}
              </div>
              <p className="text-slate-400 text-xs italic font-light pl-4 border-l border-sky-500/30">
                *50% security deposit required to finalize event and cottage reservations.
              </p>
            </div>
            {/* Dark background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 blur-[100px] rounded-full" />
          </div>
        </div>

        {/* Tailored CTA */}
        <div className="mt-24 relative rounded-[3rem] overflow-hidden group">
          <div className="absolute inset-0 bg-slate-900" />
          <div className="absolute inset-0 bg-sky-600 opacity-90 group-hover:opacity-85 transition-opacity" />
          
          <div className="relative z-10 py-20 px-8 text-center max-w-3xl mx-auto">
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-6 tracking-tight">
              Seeking a <span className="italic font-light">Custom Package?</span>
            </h3>
            <p className="text-sky-50 mb-12 text-lg font-light leading-relaxed">
              From corporate retreats to intimate celebrations, our concierge team designs itineraries as unique as your event.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href="tel:09675173928"
                  className="w-full sm:w-auto inline-flex items-center justify-center space-x-4 bg-white text-slate-900 px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-[11px] hover:scale-105 active:scale-95 transition-all shadow-2xl"
                >
                  <span>Talk to Concierge</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center bg-slate-900/20 backdrop-blur-md border border-white/30 text-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-[11px] hover:bg-white/10 transition-all"
                >
                  Inquire Now
                </a>
            </div>
          </div>

          {/* Abstract Water Pattern Overlay */}
          <div className="absolute bottom-0 right-0 w-full h-full opacity-10 pointer-events-none">
             <Waves className="w-full h-full text-white rotate-12 scale-150" />
          </div>
        </div>
        
      </div>
    </section>
  )
}

// Reusing Waves from previous icon set for the CTA background
function Waves({ className }: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
            <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
            <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        </svg>
    )
}