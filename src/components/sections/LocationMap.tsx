'use client'

import { motion } from 'framer-motion'

export function LocationMap() {
  return (
    <section id="location" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground font-display mb-4">
            Find Us in Kampala
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Opposite Centenary Park, on the main road near Shoprite
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-foreground font-display mb-2">Address</h3>
                <p className="text-foreground/70">Opposite Centenary Park, Kampala, Uganda</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground font-display mb-2">Hours</h3>
                <p className="text-foreground/70">Monday - Saturday: 11:00 AM - 9:00 PM</p>
                <p className="text-foreground/70">Sunday: 12:00 PM - 8:00 PM</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground font-display mb-2">Contact</h3>
                <p className="text-foreground/70">Phone: +256 700 000 000</p>
                <p className="text-foreground/70">WhatsApp: +256 700 000 000</p>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Centenary+Park+Kampala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-white shadow-lg transition-all hover:bg-primary/90 w-fit"
            >
              Get Directions
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative h-80 rounded-2xl overflow-hidden shadow-xl"
          >
            <iframe
              src="https://www.google.com/maps/embed/v1/place?key=AIzaSyC1XoEsvjIZfpfv2DYJ5F5XhYJyqkG6X9M&q=Centenary+Park,Kampala,Uganda"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}