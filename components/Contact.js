'use client'

import { motion } from 'framer-motion'
import { Mail, MessageCircle, Instagram, Github, Send } from 'lucide-react'
import { profile } from '@/lib/profile'

const contactItems = [
  {
    label: 'Email',
    value: profile.contact.email,
    icon: Mail,
    href: `mailto:${profile.contact.email}`,
    color: 'text-red-500',
    bgColor: 'bg-red-500/10',
    hoverBorder: 'hover:border-red-500/30',
    hoverShadow: 'hover:shadow-red-500/5',
  },
  {
    label: 'WhatsApp',
    value: profile.contact.whatsapp,
    icon: MessageCircle,
    href: `https://wa.me/${profile.contact.whatsapp}`,
    color: 'text-emerald-500',
    bgColor: 'bg-emerald-500/10',
    hoverBorder: 'hover:border-emerald-500/30',
    hoverShadow: 'hover:shadow-emerald-500/5',
  },
  {
    label: 'Instagram',
    value: `@${profile.contact.instagram}`,
    icon: Instagram,
    href: `https://instagram.com/${profile.contact.instagram}`,
    color: 'text-pink-500',
    bgColor: 'bg-pink-500/10',
    hoverBorder: 'hover:border-pink-500/30',
    hoverShadow: 'hover:shadow-pink-500/5',
  },
  {
    label: 'GitHub',
    value: profile.contact.github,
    icon: Github,
    href: `https://github.com/${profile.contact.github}`,
    color: 'text-neutral-500',
    bgColor: 'bg-neutral-500/10',
    hoverBorder: 'hover:border-neutral-500/30',
    hoverShadow: 'hover:shadow-neutral-500/5',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative top border line */}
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
              <Mail size={20} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-skin-text tracking-tight">
              Hubungi Saya
            </h2>
          </div>

          {/* Split Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch">
            {/* Left Column: CTA text */}
            <div className="lg:col-span-2 flex flex-col justify-between">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-skin-text mb-4">
                  Mari Memulai Proyek Baru Bersama
                </h3>
                <p className="text-skin-text-muted leading-relaxed text-base mb-6">
                  Punya ide menarik, proyek kolaborasi, atau sekadar ingin menyapa? Silakan hubungi saya melalui platform favorit Anda. Saya akan berusaha membalas secepat mungkin.
                </p>
              </div>

              {/* Fast reply card */}
              <div className="bg-skin-card rounded-2xl p-5 border border-skin-secondary/10 shadow-md shadow-skin-primary/5 flex items-center gap-4 mt-4 lg:mt-0">
                <div className="p-3 rounded-xl bg-skin-secondary/15 text-skin-secondary animate-pulse">
                  <Send size={18} />
                </div>
                <div>
                  <span className="block text-xs text-skin-text-muted">Waktu Respons</span>
                  <span className="font-bold text-sm text-skin-text">Kurang dari 24 jam</span>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Links Grid */}
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactItems.map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    whileHover={{ y: -4 }}
                    className={`group bg-skin-card rounded-2xl p-5 shadow-lg shadow-skin-primary/5 border border-skin-secondary/10 ${item.hoverBorder} ${item.hoverShadow} transition-all duration-300 flex items-center gap-4`}
                  >
                    <div
                      className={`p-3.5 rounded-xl ${item.bgColor} ${item.color} group-hover:scale-105 transition-all duration-300`}
                    >
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-skin-text-muted mb-0.5 font-medium tracking-wide">
                        {item.label}
                      </p>
                      <p className="font-bold text-sm md:text-base text-skin-text group-hover:text-skin-secondary transition-colors break-all w-full">
                        {item.value}
                      </p>
                    </div>
                  </motion.a>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
