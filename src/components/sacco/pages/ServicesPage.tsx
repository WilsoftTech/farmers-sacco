'use client'

import { motion } from 'framer-motion'
import { CheckCircle, ChevronRight, Smartphone } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import ServicesGrid from '@/components/sacco/sections/ServicesGrid'
import SavingsSection from '@/components/sacco/sections/SavingsSection'
import LoansSection from '@/components/sacco/sections/LoansSection'
import AgricultureSection from '@/components/sacco/sections/AgricultureSection'
import WhyChooseUs from '@/components/sacco/sections/WhyChooseUs'
import CtaBanner from '@/components/sacco/sections/CtaBanner'

const digitalFeatures = [
  'Mobile banking on the go',
  'Online loan applications',
  'Balance checking anytime',
  'Statement downloads',
  'Fund transfers between accounts',
  'Airtime purchase',
]

export default function ServicesPage() {
  const { setCurrentPage } = useAppStore()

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
            Our Services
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
            <span className="text-amber-300 font-medium">Services</span>
          </motion.div>
        </div>
      </section>

      {/* Existing Sections */}
      <ServicesGrid />
      <SavingsSection />
      <LoansSection />
      <AgricultureSection />

      {/* Digital Banking Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-800 mb-4">
                Digital Banking
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Digital Banking Services
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Manage your finances from the comfort of your home or on the go. Our digital
                banking platform gives you 24/7 access to your accounts, making banking convenient
                and accessible wherever you are.
              </p>

              <div className="space-y-4">
                {digitalFeatures.map((feature, idx) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage('digital-banking')}
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-green-700 hover:bg-green-800 text-white font-semibold rounded-lg transition-colors duration-300"
              >
                <Smartphone className="h-5 w-5" />
                Learn More About Digital Banking
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80"
                  alt="Digital banking dashboard"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/40 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <CtaBanner />
    </div>
  )
}
