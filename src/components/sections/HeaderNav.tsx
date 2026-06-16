'use client'

import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function HeaderNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-surface/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary font-display">Nour Foods</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#menu" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Menu
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            How It Works
          </Link>
          <Link href="#testimonials" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Testimonials
          </Link>
          <Link href="#location" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
            Location
          </Link>
        </nav>

        <div className="hidden md:block">
          <a
            href="tel:+256700000000"
            className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-white shadow-lg transition-all hover:bg-primary/90"
          >
            Order Now
          </a>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-surface border-t border-muted/20"
        >
          <div className="flex flex-col p-6 gap-4">
            <Link href="#menu" className="text-sm font-medium text-foreground/80" onClick={() => setIsMenuOpen(false)}>
              Menu
            </Link>
            <Link href="#how-it-works" className="text-sm font-medium text-foreground/80" onClick={() => setIsMenuOpen(false)}>
              How It Works
            </Link>
            <Link href="#testimonials" className="text-sm font-medium text-foreground/80" onClick={() => setIsMenuOpen(false)}>
              Testimonials
            </Link>
            <Link href="#location" className="text-sm font-medium text-foreground/80" onClick={() => setIsMenuOpen(false)}>
              Location
            </Link>
            <a
              href="tel:+256700000000"
              className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-white shadow-lg"
            >
              Order Now
            </a>
          </div>
        </motion.nav>
      )}
    </motion.header>
  )
}