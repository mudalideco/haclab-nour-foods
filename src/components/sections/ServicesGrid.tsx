'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const services = [
  {
    name: 'Whole Luwombo Chicken',
    price: 'UGX 28,000',
    desc: 'Whole chicken slow-cooked in banana leaves with our signature spice blend',
    image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Half Luwombo Chicken',
    price: 'UGX 16,000',
    desc: 'Half chicken portion, perfect for two with rice and salad',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=400&auto=format&fit=crop',
  },
  {
    name: 'Quarter Luwombo Chicken',
    price: 'UGX 9,000',
    desc: 'Individual portion with matoke and soup',
    image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=400',
  },
]

export function ServicesGrid() {
  return (
    <section id="menu" className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display mb-4">
            Our Menu
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Fresh halal grilled chicken, prepared daily using traditional Ugandan luwombo technique
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15, ease: 'easeOut' }}
              className="group relative flex flex-col rounded-2xl bg-background border border-muted/20 overflow-hidden shadow-lg transition-all hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col p-6 gap-3">
                <h3 className="text-xl font-bold text-foreground font-display">{service.name}</h3>
                <p className="text-sm text-foreground/70">{service.desc}</p>
                <div className="mt-auto pt-4">
                  <span className="text-2xl font-bold text-primary">{service.price}</span>
                </div>
                <a
                  href="tel:+256700000000"
                  className="inline-flex h-10 items-center justify-center rounded-full bg-primary/10 px-6 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-white mt-4"
                >
                  Order Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}