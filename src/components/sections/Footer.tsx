'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="py-16 bg-surface">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-2xl font-bold text-primary font-display mb-2">Nour Foods</div>
            <p className="text-sm text-foreground/60">
              Opposite Centenary Park, Kampala<br />
              100% Halal Grilled Chicken Daily
            </p>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <Link href="#menu" className="text-sm text-foreground/60 hover:text-primary transition-colors">
              Menu
            </Link>
            <Link href="#how-it-works" className="text-sm text-foreground/60 hover:text-primary transition-colors">
              How It Works
            </Link>
            <Link href="#testimonials" className="text-sm text-foreground/60 hover:text-primary transition-colors">
              Reviews
            </Link>
            <Link href="#location" className="text-sm text-foreground/60 hover:text-primary transition-colors">
              Location
            </Link>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-right"
          >
            <p className="text-sm text-muted-foreground">
              Powered by{' '}
              <a
                href="https://haclab.net"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline font-medium text-primary"
              >
                Haclab Co Ltd
              </a>
            </p>
            <p className="text-xs text-foreground/50 mt-1">
              © 2024 Nour Foods. All rights reserved.
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}