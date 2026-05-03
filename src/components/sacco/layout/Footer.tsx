'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Leaf,
  Send,
  ChevronRight,
  Heart,
  Shield,
  FileText,
} from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useAppStore, type PageId } from '@/lib/store'

/* ────────────────────────── Data Maps ────────────────────────── */

const quickLinks: { label: string; page: PageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Services', page: 'services' },
  { label: 'Membership', page: 'membership' },
  { label: 'Contact', page: 'contact' },
]

const serviceLinks: { label: string; page: PageId }[] = [
  { label: 'Savings Products', page: 'savings' },
  { label: 'Loan Products', page: 'loans' },
  { label: 'Agriculture Financing', page: 'agriculture' },
  { label: 'Digital Banking', page: 'digital-banking' },
  { label: 'School Fees Loans', page: 'loans' },
]

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
]

/* ────────────────────────── Animations ────────────────────────── */

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
}

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

/* ────────────────────────── Component ────────────────────────── */

export default function Footer() {
  const setCurrentPage = useAppStore((s) => s.setCurrentPage)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [subscribing, setSubscribing] = useState(false)

  /* Newsletter submit */
  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribing(true)
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 4000)
    } catch {
      // silently fail for now
    } finally {
      setSubscribing(false)
    }
  }

  return (
    <footer className="w-full select-none" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* ═══════════════ Newsletter Row ═══════════════ */}
      <div className="relative overflow-hidden bg-[#0a3d25]">
        {/* decorative bg pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="nl-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.2" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#nl-dots)" />
          </svg>
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 sm:flex-row sm:justify-between sm:px-6 md:py-10 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 text-center sm:text-left"
          >
            <div className="flex size-10 items-center justify-center rounded-full bg-[#D4A017]/20">
              <Send className="size-5 text-[#D4A017]" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white md:text-xl">Stay Updated</h3>
              <p className="text-sm text-white/70">Get the latest news and updates from Rukungiri Farmers SACCO</p>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubscribe}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex w-full max-w-md gap-2"
          >
            <Input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 flex-1 rounded-lg border-white/20 bg-white/10 px-4 text-sm text-white placeholder:text-white/50 focus-visible:border-[#D4A017] focus-visible:ring-[#D4A017]/30"
            />
            <Button
              type="submit"
              disabled={subscribing}
              className="h-10 rounded-lg bg-[#D4A017] px-5 font-semibold text-[#0F5132] shadow-md hover:bg-[#e6b42e] active:scale-[0.97] transition-all"
            >
              {subscribing ? (
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="inline-block size-4 rounded-full border-2 border-[#0F5132]/30 border-t-[#0F5132]"
                />
              ) : (
                <>
                  Subscribe
                  <Send className="ml-1 size-3.5" />
                </>
              )}
            </Button>
          </motion.form>

          <AnimatePresence>
            {subscribed && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#D4A017] px-4 py-1 text-xs font-medium text-[#0F5132] sm:bottom-3"
              >
                ✓ Successfully subscribed!
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ═══════════════ Main Footer ═══════════════ */}
      <div className="relative overflow-hidden bg-gradient-to-b from-[#0F5132] to-[#0a3d25]">
        {/* decorative top wave */}
        <div className="pointer-events-none absolute -top-px left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 40V20C240 0 480 0 720 20C960 40 1200 40 1440 20V40H0Z"
              fill="#0F5132"
            />
          </svg>
        </div>

        {/* subtle background texture */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="footer-grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#footer-grid)" />
          </svg>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-12 pt-16 sm:px-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4 lg:px-8 lg:pt-20"
        >
          {/* ─── Column 1: About ─── */}
          <motion.div variants={fadeInUp} custom={0} className="space-y-5">
            {/* Logo */}
            <div className="flex items-center gap-2.5">
              <div className="flex size-10 items-center justify-center rounded-xl bg-[#D4A017] shadow-lg shadow-[#D4A017]/20">
                <Leaf className="size-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <span className="block text-lg font-bold leading-tight text-white tracking-tight">
                  Rukungiri Farmers
                </span>
                <span className="block text-xs font-medium tracking-widest text-[#D4A017] uppercase">
                  SACCO
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/70">
              Empowering farmers and communities in Rukungiri through sustainable financial services,
              agricultural financing, and cooperative development since our founding. Together we grow.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5 pt-1">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="group flex size-9 items-center justify-center rounded-lg bg-white/10 transition-colors hover:bg-[#D4A017]"
                >
                  <Icon className="size-4 text-white/80 transition-colors group-hover:text-[#0F5132]" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* ─── Column 2: Quick Links ─── */}
          <motion.div variants={fadeInUp} custom={1} className="space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4A017]">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, page }) => (
                <li key={label}>
                  <button
                    onClick={() => setCurrentPage(page)}
                    className="group flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-[#D4A017]"
                  >
                    <ChevronRight className="size-3 text-white/30 transition-all group-hover:translate-x-0.5 group-hover:text-[#D4A017]" />
                    <span className="relative">
                      {label}
                      <span className="absolute -bottom-0.5 left-0 h-[1.5px] w-0 bg-[#D4A017] transition-all duration-300 group-hover:w-full" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ─── Column 3: Services ─── */}
          <motion.div variants={fadeInUp} custom={2} className="space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4A017]">
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map(({ label, page }) => (
                <li key={label}>
                  <button
                    onClick={() => setCurrentPage(page)}
                    className="group flex items-center gap-1.5 text-sm text-white/75 transition-colors hover:text-[#D4A017]"
                  >
                    <ChevronRight className="size-3 text-white/30 transition-all group-hover:translate-x-0.5 group-hover:text-[#D4A017]" />
                    <span className="relative">
                      {label}
                      <span className="absolute -bottom-0.5 left-0 h-[1.5px] w-0 bg-[#D4A017] transition-all duration-300 group-hover:w-full" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ─── Column 4: Contact Info ─── */}
          <motion.div variants={fadeInUp} custom={3} className="space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#D4A017]">
              Contact Us
            </h4>
            <ul className="space-y-4">
              {/* Address */}
              <li className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <MapPin className="size-4 text-[#D4A017]" />
                </div>
                <span className="text-sm leading-relaxed text-white/75">
                  Rukungiri Municipality,
                  <br />
                  Western Uganda
                </span>
              </li>
              {/* Phone */}
              <li className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <Phone className="size-4 text-[#D4A017]" />
                </div>
                <a
                  href="tel:+256700123456"
                  className="text-sm text-white/75 transition-colors hover:text-[#D4A017]"
                >
                  +256 700 123 456
                </a>
              </li>
              {/* Email */}
              <li className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <Mail className="size-4 text-[#D4A017]" />
                </div>
                <a
                  href="mailto:info@rukungirifarmerssacco.co.ug"
                  className="text-sm text-white/75 transition-colors hover:text-[#D4A017] break-all"
                >
                  info@rukungirifarmerssacco.co.ug
                </a>
              </li>
              {/* Hours */}
              <li className="flex items-start gap-3">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <Clock className="size-4 text-[#D4A017]" />
                </div>
                <div className="text-sm leading-relaxed text-white/75">
                  <p>Mon – Fri: 8:00 AM – 5:00 PM</p>
                  <p>Sat: 9:00 AM – 1:00 PM</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </motion.div>
      </div>

      {/* ═══════════════ Bottom Bar ═══════════════ */}
      <div className="bg-[#072a1a]">
        <Separator className="bg-white/10" />
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-5 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p className="text-xs text-white/50 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Rukungiri Farmers SACCO. All rights reserved.
          </p>

          <div className="flex items-center gap-4 text-xs text-white/50">
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-1 transition-colors hover:text-[#D4A017]"
            >
              <Shield className="size-3" />
              Privacy Policy
            </button>
            <span className="text-white/20">|</span>
            <button
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-1 transition-colors hover:text-[#D4A017]"
            >
              <FileText className="size-3" />
              Terms of Service
            </button>
          </div>

          <p className="flex items-center gap-1 text-xs text-white/40">
            Designed with{' '}
            <Heart className="size-3 fill-[#D4A017] text-[#D4A017]" /> for Ugandan Farmers
          </p>
        </div>
      </div>
    </footer>
  )
}
