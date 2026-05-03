'use client'

import { motion } from 'framer-motion'
import {
  PiggyBank,
  Banknote,
  Sprout,
  GraduationCap,
  Users,
  BookOpen,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react'
import { useAppStore, type PageId } from '@/lib/store'

interface ServiceCard {
  icon: LucideIcon
  title: string
  description: string
  accentColor: 'green' | 'gold'
  page: PageId
}

const services: ServiceCard[] = [
  {
    icon: PiggyBank,
    title: 'Savings Products',
    description:
      'Secure your future with our competitive savings accounts. Earn attractive interest rates while building a strong financial foundation.',
    accentColor: 'green',
    page: 'savings',
  },
  {
    icon: Banknote,
    title: 'Loan Products',
    description:
      'Access affordable credit for personal, business, and emergency needs. Flexible repayment terms designed for your comfort.',
    accentColor: 'gold',
    page: 'loans',
  },
  {
    icon: Sprout,
    title: 'Agriculture Financing',
    description:
      'Specialized loans for farming activities including crop production, dairy farming, and agricultural value addition.',
    accentColor: 'green',
    page: 'agriculture',
  },
  {
    icon: GraduationCap,
    title: 'School Fees Loans',
    description:
      "Invest in education with our school fees financing. Ensure your children's education is never interrupted by financial constraints.",
    accentColor: 'gold',
    page: 'loans',
  },
  {
    icon: Users,
    title: 'Group Financing',
    description:
      'Collaborative financing solutions for farmer groups, SACCOs, and community organizations seeking collective growth.',
    accentColor: 'green',
    page: 'loans',
  },
  {
    icon: BookOpen,
    title: 'Financial Literacy',
    description:
      'Empowering members with knowledge through workshops, training sessions, and resources on financial management and planning.',
    accentColor: 'gold',
    page: 'services',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

function ServiceCardComponent({ service }: { service: ServiceCard }) {
  const setCurrentPage = useAppStore((s) => s.setCurrentPage)

  const isGreen = service.accentColor === 'green'

  const iconBg = isGreen ? 'bg-sacco-green/10' : 'bg-sacco-gold/10'
  const iconColor = isGreen ? 'text-sacco-green' : 'text-sacco-gold'
  const borderHover = isGreen
    ? 'hover:border-sacco-green/30'
    : 'hover:border-sacco-gold/30'
  const linkColor = isGreen
    ? 'text-sacco-green hover:text-sacco-green-light'
    : 'text-sacco-gold hover:text-sacco-gold-light'

  const Icon = service.icon

  return (
    <motion.div variants={cardVariants} className="h-full">
      <div
        onClick={() => setCurrentPage(service.page)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setCurrentPage(service.page)
          }
        }}
        className={`
          h-full bg-white rounded-xl border border-gray-100 p-6 sm:p-7
          shadow-premium cursor-pointer
          transition-all duration-300 ease-out
          hover:-translate-y-1 hover:shadow-premium-lg ${borderHover}
          group outline-none focus-visible:ring-2 focus-visible:ring-sacco-green/40 focus-visible:ring-offset-2
        `}
      >
        {/* Icon */}
        <div
          className={`w-14 h-14 rounded-full ${iconBg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon className={`w-7 h-7 ${iconColor}`} />
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-sacco-green mb-3 leading-snug">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-muted-foreground text-sm leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Learn More Link */}
        <div className={`flex items-center gap-1.5 text-sm font-semibold ${linkColor} transition-colors duration-200`}>
          Learn More
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </motion.div>
  )
}

export function ServicesGrid() {
  return (
    <section id="services" className="py-16 md:py-24 bg-sacco-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-sacco-gold/10 text-sacco-gold text-xs font-semibold tracking-wider uppercase mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-sacco-green mb-4 leading-tight">
            Comprehensive Financial Services for Every Need
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            From savings to agricultural financing, we provide tailored solutions that empower
            our members to achieve financial freedom.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7"
        >
          {services.map((service) => (
            <ServiceCardComponent key={service.title} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesGrid
