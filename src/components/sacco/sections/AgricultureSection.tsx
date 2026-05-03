'use client'

import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface FinancedActivity {
  id: string
  label: string
}

const financedActivities: FinancedActivity[] = [
  { id: 'coffee', label: 'Coffee farming and processing' },
  { id: 'banana', label: 'Banana plantation management' },
  { id: 'dairy', label: 'Dairy farming and milk production' },
  { id: 'storage', label: 'Crop storage and value addition' },
  { id: 'equipment', label: 'Farm equipment and inputs' },
  { id: 'livestock', label: 'Livestock trading' },
]

export default function AgricultureSection() {
  return (
    <section id="agriculture" className="relative overflow-hidden">
      {/* Green gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-900 via-green-800 to-emerald-700" />
      {/* Decorative pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="inline-block rounded-full bg-amber-400/20 px-4 py-1.5 text-sm font-semibold text-amber-300 mb-6">
              Agriculture Financing
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
              Financing Solutions Designed for{' '}
              <span className="text-amber-400">Farmers</span>
            </h2>

            <p className="mt-6 text-lg text-green-100 leading-relaxed max-w-xl">
              As a farmers&apos; SACCO, we understand the unique financial needs
              of agricultural communities. Our agriculture financing products are
              designed around planting seasons, harvest cycles, and market
              dynamics to ensure you get the support you need, when you need it
              most.
            </p>

            {/* Financed Activities List */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {financedActivities.map((activity, idx) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * idx }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="h-5 w-5 shrink-0 text-amber-400" />
                  <span className="text-green-50 text-sm sm:text-base">
                    {activity.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-10">
              <Button
                size="lg"
                className="bg-amber-500 hover:bg-amber-400 text-green-950 font-semibold px-8"
              >
                Apply for Agriculture Loan
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* Decorative border */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-amber-400/40 to-green-400/40 -z-10" />

              <img
                src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80"
                alt="Agricultural financing for farmers in Rukungiri"
                className="w-full h-auto object-cover rounded-2xl"
                loading="lazy"
              />

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute bottom-6 right-6 left-6 sm:left-auto sm:w-72 rounded-xl bg-white/95 backdrop-blur-sm p-5 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100">
                    <CheckCircle className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-green-900">
                      Over UGX 2B+
                    </p>
                    <p className="text-xs text-gray-600">
                      Disbursed to farmers across Rukungiri
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
