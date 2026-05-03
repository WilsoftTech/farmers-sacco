'use client'

import { motion } from 'framer-motion'
import {
  ChevronRight,
  Sprout,
  Milk,
  Tractor,
  Factory,
  Wheat,
  Quote,
} from 'lucide-react'
import { useAppStore } from '@/lib/store'
import AgricultureSection from '@/components/sacco/sections/AgricultureSection'
import CtaBanner from '@/components/sacco/sections/CtaBanner'

const agriLoanProducts = [
  {
    icon: Sprout,
    title: 'Crop Production Loan',
    amount: 'UGX 500,000 – UGX 20,000,000',
    rate: '8% p.a.',
    description:
      'Financing for seeds, fertilizers, pesticides, and labor costs for crop production cycles.',
  },
  {
    icon: Milk,
    title: 'Dairy Farming Loan',
    amount: 'UGX 1,000,000 – UGX 30,000,000',
    rate: '9% p.a.',
    description:
      'Support for purchasing dairy cows, feed, veterinary services, and milking equipment.',
  },
  {
    icon: Tractor,
    title: 'Farm Equipment Loan',
    amount: 'UGX 2,000,000 – UGX 50,000,000',
    rate: '10% p.a.',
    description:
      'Finance the purchase of tractors, irrigation systems, and other modern farming equipment.',
  },
  {
    icon: Factory,
    title: 'Value Addition Loan',
    amount: 'UGX 1,000,000 – UGX 25,000,000',
    rate: '9% p.a.',
    description:
      'Funding for processing equipment, packaging materials, and marketing of value-added products.',
  },
  {
    icon: Wheat,
    title: 'Input Financing Loan',
    amount: 'UGX 200,000 – UGX 10,000,000',
    rate: '7% p.a.',
    description:
      'Quick financing for agricultural inputs including seeds, fertilizers, and agro-chemicals.',
  },
]

const successStories = [
  {
    name: 'Mary Tushabe',
    location: 'Rukungiri Town',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&q=80',
    quote:
      'Thanks to the Crop Production Loan, I was able to expand my coffee plantation from 2 to 8 acres. My income has tripled and I can now afford to send all my children to good schools.',
    achievement: 'Expanded coffee farm from 2 to 8 acres',
  },
  {
    name: 'John Mugisha',
    location: 'Kebisoni',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&q=80',
    quote:
      'The Dairy Farming Loan helped me purchase 10 high-yield cows. I now supply over 200 liters of milk daily to the local cooperative, earning a steady income throughout the year.',
    achievement: 'Supplies 200+ liters of milk daily',
  },
  {
    name: 'Grace Katushabe',
    location: 'Nyakishenyi',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&q=80',
    quote:
      'With the Value Addition Loan, I set up a banana flour processing unit. Instead of selling raw bananas, I now sell packaged flour at 3x the price, transforming my family\'s livelihood.',
    achievement: 'Triple income through value addition',
  },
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

export default function AgriculturePage() {
  const { setCurrentPage } = useAppStore()

  return (
    <div>
      {/* Hero Banner with farm background */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-900/85 via-green-800/80 to-emerald-800/85" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold text-white mb-4"
          >
            Agriculture Financing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-green-100 text-lg md:text-xl max-w-2xl mx-auto mb-4"
          >
            Tailored financial solutions designed around planting seasons and harvest cycles
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center justify-center gap-2 text-green-200 text-sm"
          >
            <button
              onClick={() => setCurrentPage('home')}
              className="hover:text-white transition-colors"
            >
              Home
            </button>
            <ChevronRight className="h-4 w-4" />
            <span className="text-amber-300 font-medium">Agriculture</span>
          </motion.div>
        </div>
      </section>

      {/* Agriculture Section */}
      <AgricultureSection />

      {/* Agriculture Loan Products */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-800 mb-4">
              Loan Products
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Agriculture Loan Products
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Specialized financing options to support every aspect of your agricultural enterprise.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {agriLoanProducts.map((product) => {
              const Icon = product.icon
              return (
                <motion.div
                  key={product.title}
                  variants={itemVariants}
                  className="group bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4 group-hover:bg-green-700 transition-colors duration-300">
                    <Icon className="h-6 w-6 text-green-700 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{product.title}</h3>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-lg font-bold text-green-700">{product.rate}</span>
                    <span className="text-sm text-gray-500">interest</span>
                  </div>
                  <p className="text-sm font-medium text-gray-800 mb-3">{product.amount}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 mb-4">
              Success Stories
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Farmers Who Transformed Their Lives
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-6"
          >
            {successStories.map((story) => (
              <motion.div
                key={story.name}
                variants={itemVariants}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h4 className="text-white font-bold text-lg">{story.name}</h4>
                    <p className="text-green-200 text-sm">{story.location}</p>
                  </div>
                </div>
                <div className="p-6">
                  <Quote className="h-6 w-6 text-green-200 mb-3" />
                  <p className="text-gray-600 text-sm leading-relaxed italic mb-4">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-2 pt-3 border-t border-gray-100">
                    <Sprout className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-semibold text-green-700">
                      {story.achievement}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
