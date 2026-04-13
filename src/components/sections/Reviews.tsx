'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote, Users, Calendar, ArrowRight, CheckCircle2, Heart, Award } from 'lucide-react'

// Custom hook for scroll animations
function FadeIn({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" })
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  )
}

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: "Maria Santos",
      rating: 5,
      date: "March 2024",
      tag: "Family",
      review: "The wave pool was absolutely amazing! My kids had so much fun and the lifeguards were very attentive. The shaded areas were perfect for us adults who wanted to relax.",
      avatar: "MS"
    },
    {
      id: 2,
      name: "Juan Reyes",
      rating: 5,
      date: "February 2024",
      tag: "Value",
      review: "Great place for family outing! The pools with shade are really nice, especially during hot weather. The cottages were spacious and clean. Very affordable rates.",
      avatar: "JR"
    },
    {
      id: 3,
      name: "Ana Cruz",
      rating: 5,
      date: "January 2024",
      tag: "Atmosphere",
      review: "Beautiful resort with well-maintained facilities. The night swimming experience was magical with all the lights. A true gem in Santo Domingo.",
      avatar: "AC"
    },
    {
      id: 4,
      name: "Carlos Mendoza",
      rating: 5,
      date: "December 2023",
      tag: "Corporate",
      review: "Perfect venue for our company outing! The staff was very helpful in organizing our event. The wave pool was the highlight of our team building.",
      avatar: "CM"
    },
    {
      id: 5,
      name: "Elena Garcia",
      rating: 5,
      date: "November 2023",
      tag: "Safety",
      review: "Clean and safe environment for kids. The lifeguards are always on duty and very professional. My family feels secure every time we visit.",
      avatar: "EG"
    },
    {
      id: 6,
      name: "Roberto Torres",
      rating: 4,
      date: "October 2023",
      tag: "Comfort",
      review: "Good value for money. The resort is well-maintained and the staff is friendly. Parking is convenient and free. Great for weekend trips.",
      avatar: "RT"
    }
  ]

  const renderStars = (rating: number) => (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-3 h-3 ${i < rating ? 'fill-sky-500 text-sky-500' : 'text-slate-200'}`}
        />
      ))}
    </div>
  )

  const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

  return (
    <section id="reviews" className="py-32 bg-[#fafafa] font-sans relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sky-50 rounded-full blur-[120px] -z-10 opacity-60" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Editorial Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-12">
          <FadeIn>
            <div className="max-w-2xl relative">
              <div className="absolute -left-6 top-2 w-1 h-12 bg-sky-500 rounded-full hidden md:block" />
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-sky-600 font-black mb-6 flex items-center gap-3">
                <Award className="w-3 h-3" /> Guest Voices
              </h2>
              <h3 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.1] tracking-tighter">
                Shared <br />
                <span className="italic font-light text-slate-500">Moments & Memories</span>
              </h3>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-white p-2 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center">
              <div className="px-8 py-4 text-center border-r border-slate-100">
                <div className="text-4xl font-serif text-slate-900 leading-none">{averageRating.toFixed(1)}</div>
                <div className="mt-2">{renderStars(5)}</div>
              </div>
              <div className="px-8 py-4">
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-1">Trusted By</p>
                <p className="text-slate-900 font-serif italic text-lg whitespace-nowrap">840+ Happy Guests</p>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Masonry-Style Responsive Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {reviews.map((review, idx) => (
            <div key={review.id} className="break-inside-avoid">
              <FadeIn delay={idx * 0.1}>
                <div className="group relative p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)] transition-all duration-700">
                  <div className="flex justify-between items-start mb-8">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white text-xs font-black tracking-tighter group-hover:bg-sky-500 transition-all duration-500 group-hover:rotate-6">
                          {review.avatar}
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                           <CheckCircle2 className="w-3 h-3 text-sky-500" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-sm font-black text-slate-900 tracking-tight">{review.name}</h4>
                        <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">{review.date}</p>
                      </div>
                    </div>
                    <div className="px-3 py-1 bg-slate-50 rounded-full text-[9px] font-black uppercase tracking-tighter text-sky-600 border border-sky-100/50">
                      {review.tag}
                    </div>
                  </div>

                  <div className="relative">
                    <Quote className="absolute -top-4 -left-2 w-8 h-8 text-slate-50 opacity-50 group-hover:text-sky-50 transition-colors" />
                    <p className="relative z-10 text-slate-600 font-light leading-relaxed text-[15px]">
                      "{review.review}"
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       {renderStars(review.rating)}
                       <span className="text-[10px] font-black text-slate-300 ml-2 tracking-widest uppercase">Verified</span>
                    </div>
                    <Heart className="w-4 h-4 text-slate-100 group-hover:text-pink-400 transition-colors cursor-pointer" />
                  </div>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>

        {/* Feature Bento Section */}
        <div className="mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <FadeIn>
              <div className="h-full bg-slate-900 rounded-[3.5rem] p-10 md:p-16 text-white relative overflow-hidden group">
                <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
                  {[
                    { icon: <Users />, title: "Family Focus", desc: "Safety is our priority with proactive, certified lifeguards." },
                    { icon: <Star />, title: "Wave Tech", desc: "The most advanced wave pool experience in Nueva Ecija." },
                    { icon: <Calendar />, title: "Event Venue", desc: "Seamless hosting for everything from birthdays to retreats." }
                  ].map((item, i) => (
                    <div key={i} className="group/item">
                      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-8 border border-white/10 group-hover/item:bg-sky-500 group-hover/item:border-sky-400 transition-all duration-500">
                        <span className="text-sky-400 group-hover/item:text-white transition-colors">{item.icon}</span>
                      </div>
                      <h5 className="font-serif text-2xl mb-4 italic tracking-tight">{item.title}</h5>
                      <p className="text-slate-400 text-sm font-light leading-relaxed group-hover/item:text-slate-200 transition-colors">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
                {/* Decorative Glow */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[100px] group-hover:bg-sky-500/20 transition-all duration-1000" />
              </div>
            </FadeIn>
          </div>

          <div className="lg:col-span-4">
            <FadeIn delay={0.2}>
              <div className="h-full bg-sky-500 rounded-[3.5rem] p-12 flex flex-col justify-center text-white relative shadow-[0_30px_60px_-15px_rgba(14,165,233,0.4)]">
                <h4 className="text-3xl font-serif mb-6 leading-tight">Share Your <br />Sanctuary Story</h4>
                <p className="text-sky-50 font-light text-base mb-10 leading-relaxed">
                  Loved your stay? Help others discover the infinity of Santo Domingo.
                </p>
                
                <div className="space-y-4">
                  <a 
                    href="https://facebook.com/florentinainfinityresort" 
                    target="_blank" 
                    className="flex items-center justify-between w-full bg-white text-slate-900 px-8 py-5 rounded-2xl group transition-all hover:scale-[1.02] active:scale-95 shadow-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="bg-sky-50 p-2 rounded-lg">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-sky-600">
                          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                      </div>
                      <span className="text-[11px] font-black uppercase tracking-[0.2em]">Post to Facebook</span>
                    </div>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                  
                  <a 
                    href="#contact" 
                    className="flex items-center justify-between w-full bg-slate-950 text-white px-8 py-5 rounded-2xl group transition-all hover:bg-slate-900 hover:scale-[1.02] active:scale-95 shadow-xl"
                  >
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] ml-2">Book Your Visit</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  )
}