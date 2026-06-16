'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const galleryImages = [
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600',
  'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600',
]

export function GallerySection() {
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
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display mb-4">
            Daily Prep Gallery
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Fresh ingredients and clean prep every morning
          </p>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: 'easeOut' }}
              className="break-inside-avoid mb-6 rounded-xl overflow-hidden shadow-lg"
            >
              <div className="relative h-64 md:h-80">
                <Image
                  src={src}
                  alt={`Fresh ingredient prep photo ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}