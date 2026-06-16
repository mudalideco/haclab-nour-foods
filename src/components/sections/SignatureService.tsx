'use client'

import { motion } from 'framer-motion'
import { ParallaxLayer } from '@/components/primitives/ParallaxLayer'
import Image from 'next/image'

export function SignatureService() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <ParallaxLayer depth={0.15} className="relative">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
<Image
                 src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=800"
                 alt="Chef preparing grilled chicken with banana leaves"
                 fill
                 className="object-cover"
               />
            </div>
          </ParallaxLayer>

          <div className="flex flex-col gap-6">
            <motion.h2
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display"
            >
              Our Signature Luwombo Chicken
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-lg text-foreground/70"
            >
              Chicken marinated for 24 hours in our secret blend of Middle Eastern za&apos;atar, then slow-steamed in banana leaves the traditional Ugandan way. This luwombo technique preserves every drop of flavor.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-3"
            >
              <li className="flex items-center gap-3 text-foreground/80">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>100% Halal certified chicken</span>
              </li>
              <li className="flex items-center gap-3 text-foreground/80">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>Free-range from local farms</span>
              </li>
              <li className="flex items-center gap-3 text-foreground/80">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>Traditional banana leaf wrapping</span>
              </li>
              <li className="flex items-center gap-3 text-foreground/80">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>Middle Eastern spice blend</span>
              </li>
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <a
                href="#menu"
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-white shadow-lg transition-all hover:bg-primary/90"
              >
                Order Signature Chicken
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}