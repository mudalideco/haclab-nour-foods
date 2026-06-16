'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export function AboutSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div className="flex flex-col gap-6">
            <motion.h2
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display"
            >
              Our Story: Family, Flavor, Faith
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-lg text-foreground/70"
            >
              Started in 2020 by the Nabulumba family, Nour Foods began as a modest kitchen serving neighbors. Today, we've grown but kept our promise: every dish is 100% halal, made fresh daily, and cooked with the same care we'd serve our own family.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-foreground/70"
            >
              "Nour" means light in Arabic — we believe food brings light to every table, community, and celebration.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col gap-3 text-foreground/80"
            >
              <p className="text-sm"><span className="font-medium text-primary">Founded:</span> 2020</p>
              <p className="text-sm"><span className="font-medium text-primary">Hours:</span> 7am - 9pm Daily</p>
              <p className="text-sm"><span className="font-medium text-primary">Mission:</span> Authentic halal food for our community</p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800"
                alt="Nour Foods family kitchen with fresh ingredients"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}