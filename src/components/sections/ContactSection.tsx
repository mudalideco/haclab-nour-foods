'use client'

import { motion } from 'framer-motion'

export function ContactSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display mb-4">
            Call Us Now
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Ready for fresh luwombo chicken? Call or WhatsApp for quick pickup
          </p>
        </motion.div>

        <div className="flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="text-5xl md:text-6xl font-bold text-primary font-display">
              +256 700 000 000
            </div>
            <p className="text-foreground/70">Open daily 11am - 9pm</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="tel:+256700000000"
              className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-10 text-base font-medium text-white shadow-lg transition-all hover:bg-primary/90"
            >
              Call to Order
            </a>
            <a
              href="https://wa.me/256700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-full border border-primary px-10 text-base font-medium text-primary transition-all hover:bg-primary hover:text-white"
            >
              WhatsApp Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}