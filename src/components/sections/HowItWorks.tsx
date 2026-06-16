'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    num: '1',
    title: 'Choose Your Chicken',
    desc: 'Select whole, half, or quarter chicken from our menu',
  },
  {
    num: '2',
    title: 'We Marinate',
    desc: 'Our chefs marinate with za\'atar and local spices for 24 hours',
  },
  {
    num: '3',
    title: 'Luwombo Steam',
    desc: 'Slow-steamed in banana leaves using traditional Ugandan technique',
  },
  {
    num: '4',
    title: 'Ready for Pickup',
    desc: 'Fresh off the steam, ready for takeaway in 15 minutes',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display mb-4">
            How Our Luwombo Works
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Four simple steps to the most flavorful halal chicken in Kampala
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className="flex flex-col items-center text-center gap-4"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary text-2xl font-bold text-white">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-foreground font-display">{step.title}</h3>
              <p className="text-sm text-foreground/70">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}