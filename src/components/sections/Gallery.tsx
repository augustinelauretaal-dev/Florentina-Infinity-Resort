'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  X, ChevronLeft, ChevronRight, Maximize2, 
  Camera, Sparkles, Play, Share2 
} from 'lucide-react'

// Lightweight hook for scroll reveal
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

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState('All')
  const headerReveal = useScrollReveal()

  const galleryImages = [
    { id: 1, src: "/gallery/wave-pool.jpg", alt: "Signature Wave Pool", category: "Wave Pool" },
    { id: 2, src: "/gallery/main-pool.jpg", alt: "Main Infinity Pool", category: "Swimming Pool" },
    { id: 3, src: "/gallery/cottages.jpg", alt: "Private Cottages", category: "Cottages" },
    { id: 4, src: "/gallery/shaded-area.jpg", alt: "Sunset Lounge", category: "Facilities" },
    { id: 5, src: "/gallery/kids-pool.jpg", alt: "Children's Splash Zone", category: "Swimming Pool" },
    { id: 6, src: "/gallery/restaurant.jpg", alt: "Al Fresco Dining", category: "Facilities" },
    { id: 7, src: "/gallery/parking.jpg", alt: "Guest Parking", category: "Facilities" },
    { id: 8, src: "/gallery/nights-swimming.jpg", alt: "Night Illumination", category: "Night Swimming" },
    { id: 9, src: "/gallery/lifeguard.jpg", alt: "Certified Safety Team", category: "Safety" },
    { id: 10, src: "/gallery/entrance.jpg", alt: "The Grand Entrance", category: "Overview" },
    { id: 11, src: "/gallery/landscape.jpg", alt: "Resort Grounds", category: "Overview" },
    { id: 12, src: "/gallery/facilities.jpg", alt: "Premium Suites", category: "Facilities" }
  ]

  const categories = ['All', ...Array.from(new Set(galleryImages.map(img => img.category)))]
  
  const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory)

  const openLightbox = (id: number) => {
    const index = galleryImages.findIndex(img => img.id === id)
    setSelectedImage(index)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setSelectedImage(null)
    document.body.style.overflow = 'unset'
  }

  const navigateImage = (e: React.MouseEvent, direction: 'prev' | 'next') => {
    e.stopPropagation()
    if (selectedImage === null) return
    if (direction === 'prev') {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1)
    } else {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1)
    }
  }

  return (
    <section id="gallery" className="py-32 bg-[#fafafa] font-sans relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Editorial Header */}
        <div 
          ref={headerReveal.ref}
          className={`flex flex-col md:flex-row md:items-end justify-between mb-20 gap-10 transition-all duration-1000 transform ${
            headerReveal.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="max-w-2xl relative">
            <div className="absolute -left-6 top-2 w-1 h-12 bg-sky-500 rounded-full hidden md:block" />
            <h2 className="text-[10px] uppercase tracking-[0.5em] text-sky-600 font-bold mb-6 flex items-center gap-3">
              <Sparkles className="w-3 h-3" /> Visual Tour
            </h2>
            <h3 className="text-5xl md:text-7xl font-serif text-slate-900 leading-[1.05] tracking-tighter">
              Capture the <br />
              <span className="italic font-light text-slate-500">Infinity Moment</span>
            </h3>
          </div>
          
          {/* Refined Filter System */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all duration-500 ${
                  activeCategory === cat 
                    ? 'text-white' 
                    : 'text-slate-400 hover:text-slate-900'
                }`}
              >
                <span className="relative z-10">{cat}</span>
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute inset-0 bg-slate-900 rounded-full shadow-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid with Framer Motion Animation */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence mode='popLayout'>
            {filteredImages.map((image) => (
              <motion.div
                layout
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="relative group cursor-none overflow-hidden rounded-[2rem] bg-slate-200 shadow-sm hover:shadow-2xl transition-shadow duration-700"
                onClick={() => openLightbox(image.id)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                  onError={(e) => {
                    e.currentTarget.src = `https://picsum.photos/seed/florentina-${image.id}/600/${image.id % 2 === 0 ? '800' : '500'}`
                  }}
                />
                
                {/* Modern Editorial Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
                    <p className="text-sky-400 text-[10px] font-black uppercase tracking-[0.3em] mb-3">{image.category}</p>
                    <h4 className="text-white font-serif text-2xl leading-tight">{image.alt}</h4>
                  </div>
                </div>

                {/* The "Interaction" Cursor */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 scale-50 group-hover:scale-100">
                  <Maximize2 className="w-6 h-6 text-white" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Cinematic Video Section */}
        <div className="mt-40">
          <div className="flex flex-col items-center text-center mb-16">
            <div className="w-12 h-12 rounded-full bg-sky-50 flex items-center justify-center mb-6">
              <Play className="w-5 h-5 text-sky-600 fill-current" />
            </div>
            <h3 className="text-4xl md:text-5xl font-serif text-slate-900 mb-4">The Motion Picture</h3>
            <p className="text-slate-500 font-light max-w-lg leading-relaxed">
              Step into the atmosphere of Florentina Infinity. Experience the waves and the vibe through our latest featurette.
            </p>
          </div>

          <div className="max-w-5xl mx-auto group relative">
            {/* The Video Wrapper */}
            <div className="relative w-full aspect-video rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[8px] border-white bg-slate-950">
              <iframe 
                src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F2150649412340548%2F&show_text=false&width=560&t=0" 
                title="Resort Experience Video"
                style={{ border: "none", overflow: "hidden" }} 
                scrolling="no" 
                frameBorder="0" 
                allowFullScreen={true}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                className="absolute top-0 left-0 w-full h-full opacity-90 group-hover:opacity-100 transition-opacity duration-700"
              />
              
              {/* Decorative Frame Elements */}
              <div className="absolute top-8 left-8 flex items-center gap-3 text-white/50 text-[10px] font-bold uppercase tracking-widest">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> REC: FLORENTINA_PROD
              </div>
              <Share2 className="absolute bottom-8 right-8 w-5 h-5 text-white/50 cursor-pointer hover:text-white transition-colors" />
            </div>
            
            {/* Background Glow for Video */}
            <div className="absolute -inset-10 bg-sky-500/10 blur-[100px] rounded-full -z-10 group-hover:bg-sky-500/20 transition-all duration-1000" />
          </div>
        </div>

        {/* Experience CTA */}
        <div className="mt-40 relative rounded-[4rem] overflow-hidden bg-slate-900 py-24 px-8 text-center">
          <div className="absolute inset-0 opacity-40">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-sky-600/30 via-transparent to-transparent"></div>
          </div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <Camera className="w-12 h-12 text-sky-400 mx-auto mb-8" />
            <h3 className="text-4xl md:text-6xl font-serif text-white mb-8 tracking-tight">
              Ready for your <br /><span className="italic font-light text-slate-400">Close Up?</span>
            </h3>
            <p className="text-slate-400 text-lg font-light mb-12 leading-relaxed">
              Pictures can only tell half the story. The rhythm of the waves, the mountain air, and the warmth of the sun are best experienced in person.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="#contact"
                className="bg-sky-500 text-white px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-[11px] hover:bg-white hover:text-slate-900 transition-all shadow-2xl hover:scale-105 active:scale-95"
              >
                Book Your Escape
              </a>
              <button className="text-white/50 hover:text-white text-[11px] font-black uppercase tracking-[0.2em] transition-colors">
                View Local Guide
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Immersive Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/98 backdrop-blur-3xl flex items-center justify-center p-6 md:p-12"
            onClick={closeLightbox}
          >
            {/* Close UI */}
            <button className="absolute top-8 right-8 text-white/30 hover:text-white transition-colors z-[110] group">
              <X className="w-10 h-10 font-light group-hover:rotate-90 transition-transform duration-500" />
            </button>

            {/* Navigation Controls */}
            <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 md:px-12 pointer-events-none">
              <button 
                onClick={(e) => navigateImage(e, 'prev')}
                className="pointer-events-auto w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              
              <button 
                onClick={(e) => navigateImage(e, 'next')}
                className="pointer-events-auto w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </div>

            {/* Content Container */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-6xl w-full flex flex-col items-center gap-12" 
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[65vh]">
                <img
                  src={galleryImages[selectedImage].src}
                  alt={galleryImages[selectedImage].alt}
                  className="w-full h-full object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)]"
                  onError={(e) => {
                    e.currentTarget.src = `https://picsum.photos/seed/florentina-${galleryImages[selectedImage].id}/1200/800`
                  }}
                />
              </div>
              
              <div className="text-center">
                <p className="text-sky-400 text-[10px] font-black uppercase tracking-[0.4em] mb-4">
                  {galleryImages[selectedImage].category}
                </p>
                <h3 className="text-white text-3xl md:text-5xl font-serif tracking-tight">
                  {galleryImages[selectedImage].alt}
                </h3>
                <div className="mt-8 inline-flex items-center gap-4 text-white/20 text-[10px] font-black tracking-widest">
                  <div className="h-[1px] w-12 bg-white/10" />
                  {selectedImage + 1} / {galleryImages.length}
                  <div className="h-[1px] w-12 bg-white/10" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}