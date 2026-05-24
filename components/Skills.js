'use client'

import { motion } from 'framer-motion'
import { Code2, Globe, Palette, Database, Terminal, Layout } from 'lucide-react'
import { profile } from '@/lib/profile'

const iconMap = {
  Code2, Globe, Palette, Database, Terminal, Layout,
}

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-skin-primary/5">
      {/* Decorative background gradients */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-skin-secondary/30 rounded-full blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2.5 rounded-xl bg-skin-secondary/20 text-skin-secondary">
              <Code2 size={20} />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-skin-text tracking-tight">
              Skill & Keahlian
            </h2>
          </div>

          {/* Grid Container */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {profile.skills.map((skill) => {
              const IconComponent = iconMap[skill.icon] || Code2
              return (
                <motion.div
                  key={skill.name}
                  variants={item}
                  whileHover={{ y: -6 }}
                  className="group bg-skin-card rounded-2xl p-6 shadow-lg shadow-skin-primary/5 border border-skin-secondary/10 hover:border-skin-secondary/30 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Icon and Title */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-skin-secondary/10 text-skin-secondary group-hover:bg-skin-secondary group-hover:text-skin-text-on-accent transition-all duration-300">
                        <IconComponent size={22} />
                      </div>
                      <span className="text-xs font-bold text-skin-secondary px-2.5 py-1 rounded-full bg-skin-secondary/10">
                        {skill.level}
                      </span>
                    </div>

                    {/* Middle: Name and Description */}
                    <h3 className="font-bold text-lg text-skin-text mb-1 group-hover:text-skin-secondary transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-sm text-skin-text-muted leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>

                  {/* Bottom: Progress Bar */}
                  <div className="w-full h-1.5 bg-skin-primary/10 rounded-full overflow-hidden mt-6">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.level }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                      className="h-full bg-skin-secondary rounded-full"
                    />
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
