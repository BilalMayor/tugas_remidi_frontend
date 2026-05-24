'use client'

import { motion } from 'framer-motion'
import { User, CheckCircle2 } from 'lucide-react'
import { profile } from '@/lib/profile'

const stats = [
  { value: '3+', label: 'Tahun Pengalaman', desc: 'Membangun aplikasi modern' },
  { value: '25+', label: 'Proyek Selesai', desc: 'Situs web & sistem kustom' },
  { value: '99%', label: 'Kepuasan Klien', desc: 'Fokus pada solusi & kualitas' },
]

const values = [
  'Desain Responsif & Mengutamakan Mobile',
  'Arsitektur Clean Code & Mudah Dipelihara',
  'Optimasi Kecepatan & SEO Maksimal',
]

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Decorative light gradient line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-skin-secondary/30 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2.5 rounded-xl bg-skin-secondary/20 text-skin-secondary">
              <User size={20} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-skin-text tracking-tight">
              Tentang Saya
            </h2>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Description & Values */}
            <div className="lg:col-span-3 bg-skin-card rounded-2xl p-6 md:p-8 shadow-lg shadow-skin-primary/5 border border-skin-secondary/10 flex flex-col justify-between h-full">
              <div className="space-y-4 text-skin-text-muted leading-relaxed text-base md:text-lg">
                {profile.about.map((paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </div>

              {/* Checklist */}
              <div className="mt-8 pt-6 border-t border-skin-secondary/15 space-y-3.5">
                {values.map((val, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-center gap-3 text-skin-text"
                  >
                    <CheckCircle2 size={18} className="text-skin-secondary shrink-0" />
                    <span className="text-sm md:text-base font-medium">{val}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Statistics Sidebar */}
            <div className="lg:col-span-2 flex flex-col gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.15 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="bg-skin-card rounded-2xl p-5 md:p-6 shadow-lg shadow-skin-primary/5 border border-skin-secondary/10 hover:border-skin-secondary/30 transition-all duration-300"
                >
                  <span className="block text-4xl md:text-5xl font-extrabold text-skin-secondary mb-1 tracking-tight">
                    {stat.value}
                  </span>
                  <span className="block text-base font-bold text-skin-text mb-1">
                    {stat.label}
                  </span>
                  <span className="block text-sm text-skin-text-muted leading-snug">
                    {stat.desc}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
