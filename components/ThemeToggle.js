'use client'

import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/app/ThemeProvider'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isTheme1 = theme === 'theme1'

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full bg-skin-secondary/20 backdrop-blur-sm border border-skin-secondary/30 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-skin-secondary/50 flex items-center"
      aria-label="Toggle tema"
    >
      <motion.div
        className="w-6 h-6 rounded-full bg-skin-card shadow-md flex items-center justify-center"
        animate={{ x: isTheme1 ? 2 : 28 }}
        transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      >
        {isTheme1 ? (
          <Sun size={13} className="text-amber-600" />
        ) : (
          <Moon size={13} className="text-skin-secondary" />
        )}
      </motion.div>
    </button>
  )
}
