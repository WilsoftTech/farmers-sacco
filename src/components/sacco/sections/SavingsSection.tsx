'use client'

import { motion } from 'framer-motion'
import { Wallet, Lock, GraduationCap, Gift, ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SavingsProduct {
  id: string
  title: string
  minDeposit: string
  interestRate: string
  features: string[]
  icon: React.ElementType
}

const savingsProducts: SavingsProduct[] = [
  {
    id: 'regular-savings',
    title: 'Regular Savings Account',
    minDeposit: 'UGX 10,000',
    interestRate: '5% p.a.',
    features: [
      'Flexible deposits',
      'Quarterly interest',
      'No minimum balance penalty',
    ],
    icon: Wallet,
  },
  {
    id: 'fixed-deposit',
    title: 'Fixed Deposit Account',
    minDeposit: 'UGX 500,000',
    interestRate: 'Up to 10% p.a.',
    features: [
      'Lock-in periods 3–24 months',
      'Higher returns',
      'Guaranteed interest',
    ],
    icon: Lock,
  },
  {
    id: 'education-fund',
    title: "Children's Education Fund",
    minDeposit: 'UGX 5,000',
    interestRate: '6% p.a.',
    features: [
      'Education-focused',
      'Flexible withdrawals for school fees',
      'Bonus interest',
    ],
    icon: GraduationCap,
  },
  {
    id: 'christmas-savings',
    title: 'Christmas Savings Scheme',
    minDeposit: 'UGX 5,000',
    interestRate: '7% p.a.',
    features: [
      'Save throughout the year',
      'November withdrawal',
      'Festive bonus',
    ],
    icon: Gift,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function SavingsSection() {
  return (
    <section id="savings" className="relative overflow-hidden bg-white">
      {/* Subtle green gradient overlay at top */}
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-green-50/80 to-transparent pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 mb-4">
            Savings Products
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Grow Your Wealth with{' '}
            <span className="text-green-700">Secure Savings</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Choose from our range of savings products designed to help you build
            financial security and achieve your goals.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 items-start">
          {/* Product Cards — 3 cols */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {savingsProducts.map((product) => {
              const Icon = product.icon
              return (
                <motion.div
                  key={product.id}
                  variants={itemVariants}
                  className="group relative rounded-xl border border-l-4 border-l-green-600 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  {/* Icon + Title */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700 transition-colors group-hover:bg-green-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 leading-snug">
                      {product.title}
                    </h3>
                  </div>

                  {/* Interest Rate */}
                  <div className="mb-3 flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-green-700">
                      {product.interestRate}
                    </span>
                    <span className="text-sm text-gray-500">interest</span>
                  </div>

                  {/* Min Deposit */}
                  <p className="text-sm text-gray-500 mb-4">
                    Min. deposit:{' '}
                    <span className="font-medium text-gray-700">
                      {product.minDeposit}
                    </span>
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-5">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    className="w-full bg-green-700 hover:bg-green-800 text-white"
                    size="sm"
                  >
                    Open Account
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Decorative Image — 2 cols */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-2 hidden lg:block"
          >
            <div className="sticky top-28">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80"
                  alt="Secure savings growth concept"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/60 via-transparent to-transparent" />
                {/* Floating stat */}
                <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/90 backdrop-blur-sm p-4 shadow-lg">
                  <p className="text-sm font-medium text-gray-800">
                    Trusted by <span className="text-green-700 font-bold">5,000+</span> members
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Saving securely with Rukungiri Farmers SACCO
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
