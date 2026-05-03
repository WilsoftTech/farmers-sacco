'use client'

import { motion } from 'framer-motion'
import {
  Building,
  AlertCircle,
  GraduationCap,
  Sprout,
  Briefcase,
  ArrowRight,
  Clock,
  Percent,
  Banknote,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

type LoanColor = 'deep-green' | 'gold'

interface LoanProduct {
  id: string
  title: string
  amount: string
  rate: string
  term: string
  icon: React.ElementType
  color: LoanColor
}

const loanProducts: LoanProduct[] = [
  {
    id: 'development-loan',
    title: 'Development Loan',
    amount: 'Up to UGX 50,000,000',
    rate: '12% p.a.',
    term: 'Up to 36 months',
    icon: Building,
    color: 'deep-green',
  },
  {
    id: 'emergency-loan',
    title: 'Emergency Loan',
    amount: 'Up to UGX 5,000,000',
    rate: '15% p.a.',
    term: 'Up to 12 months',
    icon: AlertCircle,
    color: 'gold',
  },
  {
    id: 'school-fees-loan',
    title: 'School Fees Loan',
    amount: 'Up to UGX 10,000,000',
    rate: '10% p.a.',
    term: 'Aligned with school terms',
    icon: GraduationCap,
    color: 'deep-green',
  },
  {
    id: 'agriculture-loan',
    title: 'Agriculture Loan',
    amount: 'Up to UGX 30,000,000',
    rate: '8% p.a.',
    term: 'Aligned with harvest cycles',
    icon: Sprout,
    color: 'gold',
  },
  {
    id: 'salary-advance',
    title: 'Salary Advance',
    amount: 'Up to 50% of salary',
    rate: '5% one-time',
    term: 'Up to 3 months',
    icon: Briefcase,
    color: 'deep-green',
  },
]

const colorMap: Record<LoanColor, { border: string; bg: string; iconBg: string; iconText: string }> = {
  'deep-green': {
    border: 'border-t-green-700',
    bg: 'bg-green-700 hover:bg-green-800',
    iconBg: 'bg-green-50 group-hover:bg-green-100',
    iconText: 'text-green-700',
  },
  gold: {
    border: 'border-t-amber-500',
    bg: 'bg-amber-500 hover:bg-amber-600',
    iconBg: 'bg-amber-50 group-hover:bg-amber-100',
    iconText: 'text-amber-600',
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function LoansSection() {
  return (
    <section id="loans" className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 mb-4">
            Loan Products
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
            Affordable Credit for{' '}
            <span className="text-green-700">Every Need</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            Access flexible loan products with competitive rates tailored to
            support your personal, business, and agricultural goals.
          </p>
        </motion.div>

        {/* Loan Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {loanProducts.map((product) => {
            const Icon = product.icon
            const colors = colorMap[product.color]

            return (
              <motion.div
                key={product.id}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className={`group relative rounded-xl border border-t-4 ${colors.border} bg-white p-6 shadow-sm transition-shadow hover:shadow-lg`}
              >
                {/* Icon + Name */}
                <div className="flex items-center gap-3 mb-5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${colors.iconBg} ${colors.iconText} transition-colors`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {product.title}
                  </h3>
                </div>

                {/* Amount */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                    <Banknote className="h-4 w-4" />
                    Loan Amount
                  </div>
                  <p className="text-xl font-bold text-gray-900">
                    {product.amount}
                  </p>
                </div>

                {/* Rate + Term */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-1">
                      <Percent className="h-3.5 w-3.5" />
                      Interest Rate
                    </div>
                    <p className="font-semibold text-gray-800">{product.rate}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-1">
                      <Clock className="h-3.5 w-3.5" />
                      Term
                    </div>
                    <p className="font-semibold text-gray-800">{product.term}</p>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  className={`w-full text-white ${colors.bg}`}
                  size="sm"
                >
                  Apply Now
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <Button
            size="lg"
            className="bg-green-700 hover:bg-green-800 text-white px-8"
          >
            Apply for Loan
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="mt-3 text-sm text-gray-500">
            Competitive rates with flexible repayment terms
          </p>
        </motion.div>
      </div>
    </section>
  )
}
