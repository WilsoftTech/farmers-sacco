'use client'

import { motion } from 'framer-motion'
import { ChevronRight, MapPin, Clock, Briefcase, Heart, GraduationCap, TrendingUp, Users, Coffee, ArrowRight } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

const jobOpenings = [
  {
    title: 'Loan Officer',
    location: 'Rukungiri',
    type: 'Full Time',
    description:
      'Evaluate loan applications, conduct credit assessments, and manage a portfolio of member loans. You will work closely with farmers and community members to understand their financial needs.',
    requirements: [
      'Bachelor\'s degree in Finance, Business Administration, or related field',
      'At least 2 years of experience in microfinance or banking',
      'Strong analytical and communication skills',
      'Knowledge of agricultural financing is an added advantage',
    ],
  },
  {
    title: 'IT Officer',
    location: 'Rukungiri',
    type: 'Full Time',
    description:
      'Manage and maintain our digital banking platform, ensure system security, and provide technical support across all branches. You will play a key role in our digital transformation journey.',
    requirements: [
      'Bachelor\'s degree in Computer Science, IT, or related field',
      'Experience with banking/financial software systems',
      'Knowledge of cybersecurity best practices',
      'Problem-solving mindset and ability to work under pressure',
    ],
  },
  {
    title: 'Customer Service Representative',
    location: 'Kebisoni',
    type: 'Full Time',
    description:
      'Serve as the first point of contact for members, handle inquiries, process transactions, and ensure excellent customer experience. You will be the face of our SACCO in the Kebisoni branch.',
    requirements: [
      'Diploma in Business Administration, Customer Service, or related field',
      'Excellent interpersonal and communication skills',
      'Experience in customer-facing roles preferred',
      'Proficiency in basic computer applications',
    ],
  },
]

const workBenefits = [
  {
    icon: TrendingUp,
    title: 'Career Growth',
    description: 'Clear progression paths with regular performance reviews and promotion opportunities.',
  },
  {
    icon: GraduationCap,
    title: 'Professional Development',
    description: 'Sponsored training programs, certifications, and continuing education opportunities.',
  },
  {
    icon: Heart,
    title: 'Health & Wellness',
    description: 'Comprehensive medical insurance covering you and your dependents.',
  },
  {
    icon: Users,
    title: 'Collaborative Culture',
    description: 'Work with a supportive team dedicated to community development and financial inclusion.',
  },
  {
    icon: Coffee,
    title: 'Work-Life Balance',
    description: 'Reasonable working hours and a supportive environment that values your well-being.',
  },
  {
    icon: Briefcase,
    title: 'Competitive Pay',
    description: 'Market-competitive salaries with performance-based bonuses and annual increments.',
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

export default function CareersPage() {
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
            Join Our Team
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-green-100 text-lg max-w-2xl mx-auto mb-4"
          >
            Build your career while making a difference in farming communities
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center justify-center gap-2 text-green-100 text-sm"
          >
            <button
              onClick={() => setCurrentPage('home')}
              className="hover:text-white transition-colors"
            >
              Home
            </button>
            <ChevronRight className="h-4 w-4" />
            <span className="text-amber-300 font-medium">Careers</span>
          </motion.div>
        </div>
      </section>

      {/* Current Openings */}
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
              Current Openings
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Open Positions
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {jobOpenings.map((job) => (
              <motion.div key={job.title} variants={itemVariants}>
                <Card className="border-0 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6 md:p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm">
                          <span className="flex items-center gap-1 text-gray-600">
                            <MapPin className="h-4 w-4" />
                            {job.location}
                          </span>
                          <span className="flex items-center gap-1 text-gray-600">
                            <Clock className="h-4 w-4" />
                            {job.type}
                          </span>
                          <span className="flex items-center gap-1 text-gray-600">
                            <Briefcase className="h-4 w-4" />
                            Full-time
                          </span>
                        </div>
                      </div>
                      <Button className="bg-green-700 hover:bg-green-800 text-white font-semibold shrink-0">
                        Apply Now
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-4">{job.description}</p>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Requirements:</h4>
                      <ul className="space-y-1.5">
                        {job.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                            <ChevronRight className="h-4 w-4 text-green-600 shrink-0 mt-0.5" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Work With Us */}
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
              Benefits
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Why Work With Us
            </h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {workBenefits.map((benefit) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  variants={itemVariants}
                  className="bg-white rounded-xl p-6 border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-green-700" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
