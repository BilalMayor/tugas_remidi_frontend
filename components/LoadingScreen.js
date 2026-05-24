'use client'

import { motion } from 'framer-motion'
import { profile } from '@/lib/profile'

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.43, 0.13, 0.23, 0.96] }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-skin-bg text-skin-text"
    >
      <div className="relative flex flex-col items-center gap-4">
        {/* Logo badge with bounce and pulse */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-20 h-20 bg-skin-secondary rounded-3xl flex items-center justify-center shadow-xl shadow-skin-secondary/20 border border-skin-secondary/35"
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="text-skin-text-on-accent font-extrabold text-3xl tracking-tight"
          >
            {profile.initials}
          </motion.span>
        </motion.div>

        {/* Minimalist spinner line */}
        <div className="w-24 h-1 bg-skin-primary/10 rounded-full overflow-hidden mt-2 relative">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 bottom-0 w-1/2 bg-skin-secondary rounded-full"
          />
        </div>
      </div>
    </motion.div>
  )
}
