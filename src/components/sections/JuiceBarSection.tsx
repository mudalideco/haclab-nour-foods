'use client'

import { motion } from 'framer-motion'
import { CupSoda, Heart, Leaf } from 'lucide-react'

const juices = [
  { name: 'Carrot-Ginger', price: 'UGX 4,500', emoji: '🥕', benefit: 'Immune boost' },
  { name: 'Beet-Orange', price: 'UGX 5,000', emoji: '🍊', benefit: 'Energy kick' },
  { name: 'Mango-Passion', price: 'UGX 4,000', emoji: '🥭', benefit: 'Tropical refresh' },
  { name: 'Mixed Berry', price: 'UGX 5,500', emoji: '🍓', benefit: 'Antioxidant rich' },
]

export function JuiceBarSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <CupSoda className="w-8 h-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display">
              Fresh Juice Bar
            </h2>
          </div>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Cold-pressed daily from fresh fruits. No preservatives, no added sugar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {juices.map((juice, i) => (
            <motion.div
              key={juice.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12 }}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-background border border-muted/20"
            >
              <div className="text-4xl mb-3">{juice.emoji}</div>
              <h3 className="text-xl font-bold text-foreground font-display mb-2">{juice.name}</h3>
              <p className="text-sm text-foreground/60 mb-3">{juice.benefit}</p>
              <span className="text-lg font-semibold text-primary">{juice.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}