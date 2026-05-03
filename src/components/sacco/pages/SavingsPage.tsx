'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Calculator, Lightbulb, TrendingUp, ShieldCheck, PiggyBank, Target } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import SavingsSection from '@/components/sacco/sections/SavingsSection'
import NewsletterSection from '@/components/sacco/sections/NewsletterSection'

const savingsTips = [
  {
    icon: PiggyBank,
    title: 'Start Small, Grow Big',
    description:
      'Even the smallest deposits add up over time. Start with what you can afford and increase gradually as your income grows.',
  },
  {
    icon: Target,
    title: 'Set Clear Goals',
    description:
      'Define what you are saving for — education, farming inputs, or emergencies. Clear goals keep you motivated and focused.',
  },
  {
    icon: TrendingUp,
    title: 'Take Advantage of Interest',
    description:
      'Choose fixed deposits for higher returns. The longer you save, the more your money works for you through compound interest.',
  },
  {
    icon: ShieldCheck,
    title: 'Build an Emergency Fund',
    description:
      'Aim for 3-6 months of living expenses in an accessible savings account. This protects you from unexpected financial shocks.',
  },
]

const durationOptions = [
  { label: '6 Months', months: 6, rate: 5 },
  { label: '1 Year', months: 12, rate: 7 },
  { label: '2 Years', months: 24, rate: 10 },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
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

export default function SavingsPage() {
  const { setCurrentPage } = useAppStore()
  const [depositAmount, setDepositAmount] = useState<number>(1000000)
  const [duration, setDuration] = useState<number>(12)

  const selectedRate = durationOptions.find((d) => d.months === duration)?.rate ?? 7
  const estimatedReturns = Math.round(depositAmount * (selectedRate / 100) * (duration / 12))
  const totalAmount = depositAmount + estimatedReturns

  function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-UG').format(amount)
  }

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-green-800 via-green-700 to-emerald-700 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-amber-400 rounded-full -translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Savings Products
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-2 text-green-100 text-sm"
          >
            <button
              onClick={() => setCurrentPage('home')}
              className="hover:text-white transition-colors"
            >
              Home
            </button>
            <ChevronRight className="h-4 w-4" />
            <span className="text-amber-300 font-medium">Savings</span>
          </motion.div>
        </div>
      </section>

      {/* Savings Section */}
      <SavingsSection />

      {/* Savings Calculator */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-800 mb-4">
              <Calculator className="inline h-4 w-4 mr-1" />
              Calculator
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Savings Calculator
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Estimate how much your savings can grow with our competitive interest rates.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100"
          >
            <div className="space-y-6">
              {/* Deposit Amount */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Deposit Amount (UGX)
                </label>
                <input
                  type="number"
                  value={depositAmount}
                  onChange={(e) => setDepositAmount(Number(e.target.value) || 0)}
                  className="w-full h-12 rounded-lg border border-gray-300 px-4 text-gray-900 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all"
                  min={0}
                  step={100000}
                />
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Duration
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {durationOptions.map((opt) => (
                    <button
                      key={opt.months}
                      onClick={() => setDuration(opt.months)}
                      className={`py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                        duration === opt.months
                          ? 'bg-green-700 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Results */}
              <div className="bg-green-50 rounded-xl p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Interest Rate</span>
                  <span className="text-lg font-bold text-green-700">{selectedRate}% p.a.</span>
                </div>
                <div className="h-px bg-green-200" />
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Estimated Returns</span>
                  <span className="text-lg font-bold text-green-700">
                    UGX {formatCurrency(estimatedReturns)}
                  </span>
                </div>
                <div className="h-px bg-green-200" />
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-semibold">Total Amount</span>
                  <span className="text-xl font-bold text-green-800">
                    UGX {formatCurrency(totalAmount)}
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-400 text-center">
                * This calculator provides estimates only. Actual returns may vary based on terms and conditions.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Savings Tips */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 mb-4">
              <Lightbulb className="inline h-4 w-4 mr-1" />
              Savings Tips
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Smart Savings Strategies
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {savingsTips.map((tip) => {
              const Icon = tip.icon
              return (
                <motion.div
                  key={tip.title}
                  variants={itemVariants}
                  className="bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-green-700" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{tip.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{tip.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSection />
    </div>
  )
}
