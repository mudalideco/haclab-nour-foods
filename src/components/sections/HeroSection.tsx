'use client'

import { ParallaxLayer } from '@/components/primitives/ParallaxLayer'
import { motion } from 'framer-motion'
import Image from 'next/image'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-background overflow-hidden">
      {/* Background parallax image */}
      <ParallaxLayer depth={0.1} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1920&auto=format&fit=crop"
          alt="Grilled halal chicken being prepared with traditional spices"
          fill
          className="object-cover opacity-30"
          priority
        />
      </ParallaxLayer>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 items-center min-h-[90vh] container mx-auto px-6 gap-12">
        <div className="flex flex-col items-start gap-6">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-foreground font-display"
          >
            Halal Grilled Chicken
            <span className="text-primary block">Made the Luwombo Way</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
            className="text-lg text-foreground/70 max-w-xl"
          >
            Opposite Centenary Park, Kampala. Tender chicken slow-cooked in banana leaves with authentic Middle Eastern spices and local Ugandan flavors. 100% halal, 100% fresh.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#menu"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-white shadow-lg transition-all hover:bg-primary/90"
            >
              View Menu
            </a>
            <a
              href="tel:+256700000000"
              className="inline-flex h-12 items-center justify-center rounded-full border border-primary/30 px-8 text-sm font-medium text-primary transition-all hover:bg-primary/10"
            >
              Call to Order
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
          className="relative flex items-center justify-center"
        >
          <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl">
<Image
               src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=600&auto=format&fit=crop"
               alt="Signature grilled chicken platter"
               fill
               className="object-cover"
             />
          </div>
        </motion.div>
      </div>
    </section>
  )
}