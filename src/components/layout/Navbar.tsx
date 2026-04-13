'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone, ArrowRight, MessageCircle, Camera } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const progress = (window.scrollY / totalHeight) * 100
      setScrollProgress(progress)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Amenities', href: '#amenities' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
  ]

  return (
    <>
      {/* Top Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-[2px] bg-sky-500 z-[60] transition-all duration-150" 
        style={{ width: `${scrollProgress}%` }}
      />

      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-100 py-3 shadow-sm' 
          : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-12">
            
            {/* Logo */}
            <div className="flex-shrink-0 relative z-[60]">
              <a href="#home" className="group">
                <h1 className={`text-xl md:text-2xl tracking-tighter font-serif transition-colors duration-500 ${
                  isScrolled || isOpen ? 'text-slate-900' : 'text-white'
                }`}>
                  FLORENTINA <span className={`font-light italic transition-colors ${
                    isScrolled ? 'text-sky-600' : 'text-sky-300'
                  }`}>Infinity</span>
                </h1>
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <div className="flex items-center space-x-10">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`text-[11px] uppercase tracking-[0.2em] font-bold transition-all duration-300 group relative ${
                      isScrolled ? 'text-slate-600 hover:text-sky-600' : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-current transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </div>
            </div>

            {/* Desktop CTA & Contact */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="tel:09675173928"
                className={`flex items-center space-x-2 text-[11px] font-bold tracking-widest transition-colors ${
                  isScrolled ? 'text-slate-500 hover:text-sky-600' : 'text-white/70 hover:text-white'
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">0967 517 3928</span>
              </a>
              
              <a 
                href="#contact" 
                className={`group flex items-center gap-2 px-6 py-3 rounded-full text-[10px] uppercase tracking-[0.2em] font-black transition-all duration-500 ${
                  isScrolled 
                  ? 'bg-slate-900 text-white hover:bg-sky-600 shadow-xl shadow-sky-100' 
                  : 'bg-white text-slate-900 hover:bg-sky-50'
                }`}
              >
                Book Stay
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Mobile Toggle */}
            <div className="lg:hidden relative z-[60]">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`p-3 rounded-full transition-all duration-300 ${
                  isOpen ? 'bg-slate-100 text-slate-900' : 
                  isScrolled ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'
                }`}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Fullscreen Mobile Navigation */}
        <div className={`fixed inset-0 bg-white z-50 transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] lg:hidden ${
          isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}>
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
          
          <div className="flex flex-col h-full pt-32 px-10 relative z-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-sky-500 font-bold mb-8">Navigation</p>
            <div className="flex flex-col space-y-6">
              {navLinks.map((link, i) => (
                <a
                  key={link.name}
                  href={link.href}
                  style={{ transitionDelay: `${i * 50}ms` }}
                  className={`text-4xl font-serif text-slate-900 hover:text-sky-600 transition-all duration-500 transform ${
                    isOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className={`mt-auto mb-12 transition-all duration-1000 delay-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
              <div className="h-[1px] bg-slate-100 w-full mb-8" />
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Inquiries</p>
                  <p className="text-slate-900 font-medium text-sm">0967 517 3928</p>
                </div>
                <div className="flex space-x-5">
                  <a href="https://facebook.com/florentinainfinityresort" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-sky-600 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:text-sky-600 transition-colors">
                    <Camera className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}