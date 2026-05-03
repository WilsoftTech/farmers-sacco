'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod/v4'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import {
  ChevronRight,
  FileText,
  CheckCircle,
  ClipboardList,
  Search,
  ThumbsUp,
  Banknote,
  Loader2,
} from 'lucide-react'
import { toast } from 'sonner'
import { useAppStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import LoansSection from '@/components/sacco/sections/LoansSection'
import CtaBanner from '@/components/sacco/sections/CtaBanner'

const loanApplicationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.email('Please enter a valid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  loanType: z.string().min(1, 'Please select a loan type'),
  amount: z.string().min(1, 'Loan amount is required'),
  purpose: z.string().min(10, 'Please describe the purpose (min 10 characters)'),
})

type LoanApplicationValues = z.infer<typeof loanApplicationSchema>

const processSteps = [
  {
    step: 1,
    icon: ClipboardList,
    title: 'Apply',
    description: 'Submit your loan application online or visit any of our branches with the required documents.',
  },
  {
    step: 2,
    icon: Search,
    title: 'Review',
    description: 'Our loan officers review your application, verify documents, and assess your creditworthiness.',
  },
  {
    step: 3,
    icon: ThumbsUp,
    title: 'Approve',
    description: 'Upon successful review, your loan is approved and you receive a formal offer letter with terms.',
  },
  {
    step: 4,
    icon: Banknote,
    title: 'Disburse',
    description: 'Funds are disbursed to your account within 24-48 hours of approval and agreement signing.',
  },
]

const requirements = [
  'Valid national ID',
  'Proof of income',
  'Guarantors',
  'Savings history with the SACCO',
  'Completed application form',
]

const loanTypes = [
  'Development Loan',
  'Emergency Loan',
  'School Fees Loan',
  'Agriculture Loan',
  'Salary Advance',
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

export default function LoansPage() {
  const { setCurrentPage } = useAppStore()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<LoanApplicationValues>({
    resolver: zodResolver(loanApplicationSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      loanType: '',
      amount: '',
      purpose: '',
    },
  })

  async function onSubmit(data: LoanApplicationValues) {
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/loan-application', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!res.ok) throw new Error('Failed to submit application')

      toast.success('Application submitted successfully!', {
        description: 'We will review your application and get back to you soon.',
      })
      form.reset()
    } catch {
      toast.error('Failed to submit application', {
        description: 'Please try again later.',
      })
    } finally {
      setIsSubmitting(false)
    }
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
            Loan Products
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
            <span className="text-amber-300 font-medium">Loans</span>
          </motion.div>
        </div>
      </section>

      {/* Loans Section */}
      <LoansSection />

      {/* Loan Application Process */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="inline-block rounded-full bg-green-100 px-4 py-1.5 text-sm font-semibold text-green-800 mb-4">
              Application Process
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              How to Get Your Loan
            </h2>
            <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
              Our streamlined loan process ensures you get the funds you need quickly and efficiently.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {processSteps.map((stepItem) => {
              const Icon = stepItem.icon
              return (
                <motion.div key={stepItem.step} variants={itemVariants} className="text-center">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-7 w-7 text-green-700" />
                    </div>
                    <div className="absolute -top-2 -right-2 left-1/2 ml-4 w-7 h-7 rounded-full bg-green-700 text-white flex items-center justify-center text-xs font-bold">
                      {stepItem.step}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{stepItem.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{stepItem.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      {/* Loan Requirements */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-block rounded-full bg-amber-100 px-4 py-1.5 text-sm font-semibold text-amber-800 mb-4">
                Requirements
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Loan Requirements
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                To ensure a smooth loan application process, please ensure you have all the
                following documents and qualifications ready before applying.
              </p>
              <div className="space-y-4">
                {requirements.map((req, idx) => (
                  <motion.div
                    key={req}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                    <span className="text-gray-700 font-medium">{req}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Apply for Loan Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <FileText className="h-5 w-5 text-green-700" />
                    <h3 className="text-xl font-bold text-gray-900">Apply for a Loan</h3>
                  </div>

                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full Name *</FormLabel>
                              <FormControl>
                                <Input placeholder="John Doe" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email *</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder="john@example.com" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone *</FormLabel>
                              <FormControl>
                                <Input type="tel" placeholder="+256 700 000 000" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="loanType"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Loan Type *</FormLabel>
                              <FormControl>
                                <select
                                  {...field}
                                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                >
                                  <option value="">Select type</option>
                                  {loanTypes.map((type) => (
                                    <option key={type} value={type}>
                                      {type}
                                    </option>
                                  ))}
                                </select>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="amount"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Loan Amount (UGX) *</FormLabel>
                            <FormControl>
                              <Input type="number" placeholder="e.g. 5000000" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="purpose"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Purpose *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Describe the purpose of the loan..."
                                className="min-h-[80px] resize-none"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-2.5 transition-colors duration-300"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          'Submit Application'
                        )}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </div>
  )
}
