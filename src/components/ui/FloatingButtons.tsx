'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, MessageSquare, Send } from 'lucide-react'

export default function FloatingButtons() {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show buttons after scrolling 300px
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const actions = [
    {
      title: "Messenger",
      label: "Instant Reply",
      href: "https://m.me/florentinainfinityresort",
      color: "bg-[#0084FF]",
      icon: <MessageSquare className="w-5 h-5 fill-current" />,
      delay: 0.1
    },
    {
      title: "WhatsApp",
      label: "Direct Booking",
      href: "https://wa.me/639675173928",
      color: "bg-[#25D366]",
      icon: <Send className="w-5 h-5 fill-current" />,
      delay: 0
    }
  ]

  return (
    <div className="fixed bottom-8 right-8 z-[9999] flex flex-col-reverse items-end gap-5">
      
      {/* Main Toggle Button */}
      <motion.div
        initial={false}
        animate={isVisible ? { scale: 1, opacity: 1, y: 0 } : { scale: 0, opacity: 0, y: 20 }}
      >
        <div className="relative">
          <AnimatePresence>
            {!isOpen && isVisible && (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                className="absolute inset-0 bg-sky-500 rounded-full -z-10"
              />
            )}
          </AnimatePresence>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`w-16 h-16 rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(14,165,233,0.3)] transition-all duration-500 ${
              isOpen ? 'bg-slate-900 rotate-90' : 'bg-sky-500 hover:bg-sky-600'
            } text-white`}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                >
                  <X className="w-7 h-7 stroke-[2.5px]" />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                >
                  <MessageCircle className="w-7 h-7 fill-current" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.div>

      {/* Action Menu */}
      <div className="flex flex-col items-end gap-4 pointer-events-none">
        <AnimatePresence>
          {isOpen && actions.map((action, i) => (
            <motion.a
              key={action.title}
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 20, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.9 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 25, 
                delay: action.delay 
              }}
              className="pointer-events-auto flex items-center group"
            >
              {/* Tooltip Label */}
              <div className="mr-4 px-4 py-2 bg-white/90 backdrop-blur-md border border-slate-100 rounded-xl shadow-xl opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 leading-none mb-1">{action.label}</p>
                <p className="text-slate-900 font-bold text-xs">{action.title}</p>
              </div>

              {/* Icon Circle */}
              <div className={`w-14 h-14 ${action.color} text-white rounded-[1.25rem] flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300`}>
                {action.icon}
              </div>
            </motion.a>
          ))}
        </AnimatePresence>
      </div>

    </div>
  )
}