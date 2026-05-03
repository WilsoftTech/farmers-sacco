'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'

export default function CtaBanner() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const { setCurrentPage } = useAppStore()

  return (
    <section ref={ref} className="relative min-h-[500px] flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80')`,
          backgroundPosition: 'center',
          y: backgroundY,
        }}
      />

      {/* Dark Green Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 via-emerald-800/85 to-emerald-900/90" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Start Your Financial Journey?
          </h2>

          <p className="text-emerald-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of farmers who trust Rukungiri Farmers SACCO for their financial growth.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              onClick={() => setCurrentPage('membership')}
              className="h-12 px-8 bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold text-base transition-colors duration-300"
            >
              Become a Member
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button
              variant="outline"
              onClick={() => setCurrentPage('loans')}
              className="h-12 px-8 border-2 border-white text-white hover:bg-white hover:text-emerald-800 font-semibold text-base transition-colors duration-300 bg-transparent"
            >
              <FileText className="mr-2 h-5 w-5" />
              Apply for Loan
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
