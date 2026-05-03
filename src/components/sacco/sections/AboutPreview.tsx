'use client'

import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'

const highlights = [
  'Licensed and regulated by Uganda Microfinance Regulatory Authority',
  'Over 15,000 active members across Rukungiri District',
  'Competitive interest rates tailored for farmers',
  'Transparent governance with elected leadership',
]

export function AboutPreview() {
  const setCurrentPage = useAppStore((s) => s.setCurrentPage)

  return (
    <section id="about-preview" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-premium-lg">
              {/* Decorative green border accent */}
              <div className="absolute -top-3 -left-3 w-full h-full rounded-2xl border-2 border-sacco-green/30 -z-10" />
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl border-2 border-sacco-gold/20 -z-10" />

              <Image
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&q=80"
                alt="Rukungiri Farmers SACCO community members working together in the field"
                width={800}
                height={600}
                className="w-full h-[400px] sm:h-[480px] lg:h-[520px] object-cover rounded-2xl"
                priority
              />

              {/* Overlay badge card */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 bg-white/95 backdrop-blur-sm rounded-xl px-5 py-3 shadow-lg border border-sacco-gold/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sacco-gold/10 flex items-center justify-center">
                    <span className="text-sacco-gold font-bold text-lg">12+</span>
                  </div>
                  <div>
                    <p className="text-sacco-green font-semibold text-sm leading-tight">
                      Years of Service
                    </p>
                    <p className="text-muted-foreground text-xs">
                      Serving since 2012
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
            className="space-y-6"
          >
            {/* Gold label */}
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-sacco-gold/10 text-sacco-gold text-xs font-semibold tracking-wider uppercase">
                About Us
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold text-sacco-green leading-tight">
              A Legacy of Empowering Farmers Since 2012
            </h2>

            {/* Description paragraphs */}
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in the heart of Rukungiri Municipality, our SACCO has been a cornerstone
                of financial empowerment for farming communities across Western Uganda. We believe
                that when farmers thrive, entire communities flourish.
              </p>
              <p>
                Our cooperative brings together thousands of members who share a vision of
                prosperity through collective savings, affordable credit, and sustainable
                agricultural financing.
              </p>
            </div>

            {/* Key highlights */}
            <ul className="space-y-3 pt-2">
              {highlights.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle className="h-5 w-5 text-sacco-green shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-foreground/80 leading-snug">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>

            {/* CTA Button */}
            <div className="pt-2">
              <Button
                onClick={() => setCurrentPage('about')}
                size="lg"
                className="bg-sacco-green hover:bg-sacco-green-light text-white rounded-lg px-8 py-3 text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300 group"
              >
                Learn More
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutPreview
