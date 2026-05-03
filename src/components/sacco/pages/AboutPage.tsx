'use client'

import { motion } from 'framer-motion'
import { Shield, Users, Eye, Heart, ChevronRight } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import TeamSection from '@/components/sacco/sections/TeamSection'

const values = [
  {
    icon: Shield,
    title: 'Integrity',
    description:
      'We uphold the highest standards of honesty and ethical conduct in all our dealings with members and the community.',
  },
  {
    icon: Users,
    title: 'Member Focus',
    description:
      'Our members are at the heart of everything we do. We design products and services that put their needs first.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description:
      'We maintain open and clear communication about our operations, finances, and decision-making processes.',
  },
  {
    icon: Heart,
    title: 'Community Impact',
    description:
      'We are committed to creating positive change in Rukungiri through financial inclusion and community development.',
  },
]

const milestones = [
  {
    year: '2012',
    title: 'Founded with 50 Members',
    description:
      'Rukungiri Farmers SACCO was established by a group of dedicated farmers with a shared vision of financial empowerment.',
  },
  {
    year: '2015',
    title: 'Reached 1,000 Members',
    description:
      'Within three years, our membership grew to 1,000, reflecting the trust and confidence the community placed in us.',
  },
  {
    year: '2018',
    title: 'Launched Agriculture Financing',
    description:
      'We introduced specialized agriculture loan products tailored to planting seasons and harvest cycles.',
  },
  {
    year: '2020',
    title: 'Digital Banking Platform',
    description:
      'Embracing technology, we launched our digital banking platform enabling members to access services online.',
  },
  {
    year: '2023',
    title: '15,000+ Members and Growing',
    description:
      'Today we serve over 15,000 members across multiple branches, continuing our mission of financial empowerment.',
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

export default function AboutPage() {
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
            About Rukungiri Farmers SACCO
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
            <span className="text-amber-300 font-medium">About Us</span>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80"
                  alt="Rukungiri Farmers SACCO community"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-900/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/90 backdrop-blur-sm p-4 shadow-lg">
                  <p className="text-green-800 font-bold text-lg">Since 2012</p>
                  <p className="text-sm text-gray-600">Serving farmers with dedication</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 mb-4">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Empowering Farmers Since 2012
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Founded in 2012 by a group of visionary farmers in Rukungiri District, our SACCO
                was born from the need for accessible financial services tailored to the agricultural
                community. What started with just 50 members has grown into one of the most trusted
                financial institutions in the region, serving over 15,000 members across multiple
                branches.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Over the years, we have disbursed billions of shillings in loans, helping farmers
                expand their operations, send their children to school, and build better lives for
                their families. Our commitment to financial inclusion and community development
                remains at the core of everything we do.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <Eye className="h-5 w-5 text-green-700" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Our Mission</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      To empower farming communities through accessible financial services,
                      sustainable agricultural financing, and comprehensive financial literacy
                      programs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                    <Heart className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Our Vision</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      A prosperous Rukungiri where every farmer has access to the financial
                      resources needed to thrive.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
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
              Our Values
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              The Principles That Guide Us
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-7 w-7 text-green-700" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Our Journey Timeline */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Milestones Along the Way
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-green-200" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-green-600 border-4 border-green-100 z-10 mt-1" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <span className="inline-block px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm font-bold mb-2">
                      {milestone.year}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{milestone.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <TeamSection />
    </div>
  )
}
