'use client'

import { motion } from 'framer-motion'

const testimonials = [
  {
    quote: "Best halal chicken in Kampala! The luwombo technique makes it so tender and flavorful. I&apos;m hooked!",
    author: 'Sarah M.',
    location: 'Kampala',
  },
  {
    quote: 'Finally a place that does halal right. The za\'atar blend with local spices is incredible.',
    author: 'Ahmed K.',
    location: 'Ntinda',
  },
  {
    quote: 'Been coming here for 2 years. Always fresh, always consistent. Opposite Centenary Park is my lunch spot.',
    author: 'James O.',
    location: 'Downtown',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Don&apos;t just take our word for it - hear from our community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="flex flex-col rounded-2xl bg-background p-8 gap-4 shadow-lg"
            >
              <div className="flex gap-1 mb-2">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-primary">★</span>
                ))}
              </div>
              <p className="text-foreground/80 italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-auto pt-4">
                <div className="font-bold text-foreground font-display">{t.author}</div>
                <div className="text-sm text-foreground/60">{t.location}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}