'use client'

import { motion } from 'framer-motion'

export function StatsBar() {
  return (
    <section className="py-16 bg-primary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-4xl md:text-5xl font-bold text-white font-display">500+</div>
            <div className="text-sm text-white/80 mt-2">Happy Customers Daily</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="text-4xl md:text-5xl font-bold text-white font-display">3</div>
            <div className="text-sm text-white/80 mt-2">Years Serving Kampala</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="text-4xl md:text-5xl font-bold text-white font-display">100%</div>
            <div className="text-sm text-white/80 mt-2">Halal Certified</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-4xl md:text-5xl font-bold text-white font-display">24h</div>
            <div className="text-sm text-white/80 mt-2">Marination Time</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}