'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import CountUp from 'react-countup'
import { Users, TrendingUp, Calendar, Award } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: 15000,
    suffix: '+',
    label: 'Active Members',
  },
  {
    icon: TrendingUp,
    value: 5,
    suffix: 'B+',
    prefix: 'UGX ',
    label: 'Total Assets',
  },
  {
    icon: Calendar,
    value: 12,
    suffix: '+',
    label: 'Years of Service',
  },
  {
    icon: Award,
    value: 98,
    suffix: '%',
    label: 'Loan Recovery Rate',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="statistics"
      className="relative py-20 md:py-28 overflow-hidden"
      style={{
        background:
          'linear-gradient(135deg, #0F5132 0%, #198754 50%, #0F5132 100%)',
      }}
    >
      {/* Subtle dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase mb-4"
            style={{ backgroundColor: 'rgba(212,160,23,0.2)', color: '#D4A017' }}
          >
            Our Impact
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Numbers That Speak for Themselves
          </h2>
          <p className="mt-4 text-lg text-white/70 max-w-2xl mx-auto">
            Over a decade of empowering communities through financial inclusion and cooperative growth.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex flex-col items-center text-center p-6 md:p-8 rounded-2xl"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
              >
                {/* Icon circle */}
                <div
                  className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mb-5"
                  style={{
                    backgroundColor: 'rgba(212,160,23,0.15)',
                    border: '2px solid rgba(212,160,23,0.3)',
                  }}
                >
                  <Icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
                </div>

                {/* Animated number */}
                <div className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-2" style={{ color: '#D4A017' }}>
                  {isInView ? (
                    <CountUp
                      start={0}
                      end={stat.value}
                      duration={2.5}
                      separator=","
                      prefix={stat.prefix || ''}
                      suffix={stat.suffix || ''}
                    />
                  ) : (
                    <span>0</span>
                  )}
                </div>

                {/* Label */}
                <p className="text-sm md:text-base font-medium text-white/90 tracking-wide">
                  {stat.label}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
