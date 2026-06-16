'use client'

import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const areas = ['Kyanja', 'Ntinda', 'Bukoto', 'Kololo', 'Kamwokya', 'Ntinda East']

export function ServiceAreas() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <MapPin className="w-8 h-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display">
              Delivery Areas
            </h2>
          </div>
          <p className="text-lg text-foreground/70">
            We deliver fresh grills to your area within 30 minutes
          </p>
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          {areas.map((area, i) => (
            <motion.div
              key={area}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="px-6 py-3 rounded-full bg-primary/10 text-primary font-medium border border-primary/20"
            >
              {area}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}