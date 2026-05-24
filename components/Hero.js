'use client'

import { motion } from 'framer-motion'
import { ArrowDown, MessageSquare, ArrowRight } from 'lucide-react'
import { profile } from '@/lib/profile'

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-72 h-72 bg-skin-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            x: [0, -40, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-skin-primary/10 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 py-20 w-full relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center md:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-skin-secondary font-semibold text-lg md:text-xl mb-2 tracking-wide"
            >
              Halo, saya
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-skin-text mb-6 tracking-tight leading-tight"
            >
              {profile.name}
            </motion.h1>
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-skin-text-muted text-lg md:text-xl italic mb-8 border-l-4 border-skin-secondary pl-4 py-1"
            >
              &ldquo;{profile.quote}&rdquo;
            </motion.blockquote>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex gap-4 justify-center md:justify-start flex-wrap"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 bg-skin-secondary text-skin-text-on-accent px-6 py-3.5 rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-skin-secondary/25"
              >
                <MessageSquare size={18} />
                Hubungi Saya
              </a>
              <a
                href="#about"
                className="group inline-flex items-center gap-2 border border-skin-secondary/35 text-skin-text px-6 py-3.5 rounded-xl font-medium transition-all duration-300 hover:bg-skin-secondary/10 hover:scale-105"
              >
                Tentang Saya
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex-shrink-0"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative"
            >
              {/* Outer decorative ring */}
              <div className="absolute -inset-2 rounded-full border border-dashed border-skin-secondary/40 animate-[spin_40s_linear_infinite] pointer-events-none" />
              
              <div className="w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden ring-4 ring-skin-secondary/50 shadow-2xl shadow-skin-primary/20 relative z-10 bg-skin-card">
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.parentElement?.classList.add('bg-skin-primary/10')
                  }}
                />
              </div>
              <motion.div 
                animate={{ rotate: [0, 15, 0, 15, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  ease: "easeInOut"
                }}
                className="absolute -bottom-1 -right-1 w-14 h-14 bg-skin-secondary rounded-full flex items-center justify-center shadow-lg border-4 border-skin-card z-20"
              >
                <span className="text-2xl">👋</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.4, 1, 0.4], y: [0, 8, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 text-skin-text-muted hover:text-skin-secondary transition-colors"
        aria-label="Scroll ke halaman tentang saya"
      >
        <ArrowDown size={24} />
      </motion.a>
    </section>
  )
}
