'use client'

import { motion } from 'framer-motion'

export function ProblemSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display mb-6">
            Why Settle for Fast Food When You Can Have Fresh Luwombo?
          </h2>
          <p className="text-lg text-foreground/70">
            Kampala&apos;s lunch spots sell processed chicken in minutes. We slow-cook halal chicken for hours in banana leaves, locking in moisture and infusing authentic Middle Eastern za&apos;atar and local spices. The result? Tender, flavorful chicken that tastes like home.
          </p>
        </motion.div>
      </div>
    </section>
  )
}