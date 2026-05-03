'use client'

import { motion } from 'framer-motion'
import {
  ChevronRight,
  Smartphone,
  CreditCard,
  Search,
  ArrowRightLeft,
  FileText,
  Receipt,
  CheckCircle,
} from 'lucide-react'
import { useAppStore } from '@/lib/store'
import CtaBanner from '@/components/sacco/sections/CtaBanner'

const features = [
  {
    icon: Smartphone,
    title: 'Mobile Banking',
    description:
      'Access your accounts anytime, anywhere using your mobile phone. Check balances, make payments, and manage your finances on the go.',
  },
  {
    icon: CreditCard,
    title: 'Online Payments',
    description:
      'Pay bills, school fees, and other expenses directly from your account without visiting a branch.',
  },
  {
    icon: Search,
    title: 'Balance Inquiry',
    description:
      'Check your account balances in real-time. Know exactly how much you have at any moment.',
  },
  {
    icon: ArrowRightLeft,
    title: 'Fund Transfers',
    description:
      'Transfer money between your accounts or to other members instantly and securely.',
  },
  {
    icon: FileText,
    title: 'Loan Applications',
    description:
      'Apply for loans online without paperwork. Track your application status in real-time.',
  },
  {
    icon: Receipt,
    title: 'Statements',
    description:
      'Download and view your account statements anytime. Keep track of all your transactions.',
  },
]

const registrationSteps = [
  {
    step: 1,
    title: 'Visit Our Office',
    description: 'Come to any of our branches with your national ID and registered phone number.',
  },
  {
    step: 2,
    title: 'Register for Digital Access',
    description: 'Our staff will set up your digital banking profile and provide your credentials.',
  },
  {
    step: 3,
    title: 'Download the App',
    description: 'Download our mobile banking app from the Google Play Store or Apple App Store.',
  },
  {
    step: 4,
    title: 'Start Banking',
    description: 'Log in with your credentials and start enjoying the convenience of digital banking.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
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

export default function DigitalBankingPage() {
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
            Digital Banking
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-green-100 text-lg max-w-2xl mx-auto mb-4"
          >
            Bank from anywhere, anytime — your finances at your fingertips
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
            <span className="text-amber-300 font-medium">Digital Banking</span>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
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
              Features
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Everything You Need, Online
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Our digital banking platform puts the power of banking in your hands with a suite of
              convenient features.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="group bg-gray-50 rounded-xl p-6 border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4 group-hover:bg-green-700 transition-colors duration-300">
                    <Icon className="h-6 w-6 text-green-700 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* How to Register */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 mb-4">
              Getting Started
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              How to Register
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Get started with digital banking in just four simple steps.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {registrationSteps.map((stepItem) => (
              <motion.div key={stepItem.step} variants={itemVariants} className="text-center">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <span className="text-xl font-bold text-green-700">{stepItem.step}</span>
                  </div>
                  {stepItem.step < 4 && (
                    <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-green-200" />
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{stepItem.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{stepItem.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Download Our App */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-800 mb-4">
                Download App
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Download Our Mobile App
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Get the Rukungiri Farmers SACCO mobile app and enjoy banking at your fingertips.
                Available on both Android and iOS platforms, our app makes it easy to manage your
                finances wherever you are.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  'Real-time balance checking',
                  'Instant fund transfers',
                  'Loan application tracking',
                  'Secure transaction history',
                ].map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button className="inline-flex items-center gap-3 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.523 2.19L3.777 10.362c-.442.254-.442.926 0 1.18l13.746 8.173c.458.272 1.032-.064 1.032-.59V2.78c0-.526-.574-.862-1.032-.59zM5.827 11L15 5.638v10.724L5.827 11z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] opacity-80">GET IT ON</div>
                    <div className="text-sm font-semibold -mt-0.5">Google Play</div>
                  </div>
                </button>
                <button className="inline-flex items-center gap-3 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg font-medium transition-colors">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-[10px] opacity-80">Download on the</div>
                    <div className="text-sm font-semibold -mt-0.5">App Store</div>
                  </div>
                </button>
              </div>
            </motion.div>

            {/* Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex justify-center"
            >
              <div className="relative w-64 md:w-72">
                {/* Phone frame */}
                <div className="relative bg-gray-900 rounded-[2.5rem] p-3 shadow-2xl">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-10" />
                  <div className="relative bg-gradient-to-br from-green-600 to-emerald-700 rounded-[2rem] overflow-hidden">
                    <div className="p-6 min-h-[480px] flex flex-col">
                      {/* App header */}
                      <div className="text-center mb-8">
                        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
                          <Smartphone className="h-6 w-6 text-white" />
                        </div>
                        <h4 className="text-white font-bold text-sm">Rukungiri Farmers SACCO</h4>
                        <p className="text-green-200 text-xs mt-1">Digital Banking</p>
                      </div>

                      {/* Balance card */}
                      <div className="bg-white/15 rounded-xl p-4 mb-4 backdrop-blur-sm">
                        <p className="text-green-200 text-xs">Account Balance</p>
                        <p className="text-white text-xl font-bold">UGX 2,450,000</p>
                      </div>

                      {/* Quick actions */}
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        {[
                          { icon: ArrowRightLeft, label: 'Transfer' },
                          { icon: CreditCard, label: 'Pay' },
                          { icon: FileText, label: 'Loans' },
                        ].map((action) => (
                          <div
                            key={action.label}
                            className="bg-white/10 rounded-lg p-2 text-center backdrop-blur-sm"
                          >
                            <action.icon className="h-4 w-4 text-white mx-auto mb-1" />
                            <p className="text-white text-[10px]">{action.label}</p>
                          </div>
                        ))}
                      </div>

                      {/* Recent transactions */}
                      <div className="flex-1">
                        <p className="text-white/80 text-xs font-medium mb-2">Recent</p>
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="flex items-center gap-2 py-1.5">
                            <div className="w-6 h-6 rounded-full bg-white/15" />
                            <div className="flex-1">
                              <div className="h-2 w-20 bg-white/20 rounded" />
                            </div>
                            <div className="h-2 w-12 bg-white/20 rounded" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
