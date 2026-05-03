'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

interface Testimonial {
  name: string
  role: string
  initials: string
  quote: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    name: 'Maria Tushabe',
    role: 'Coffee Farmer',
    initials: 'MT',
    quote:
      'Rukungiri Farmers SACCO transformed my coffee farming business. With their agriculture loan, I expanded my plantation and now export quality coffee. The low interest rates and flexible terms made everything possible.',
    rating: 5,
  },
  {
    name: 'James Mugarura',
    role: 'Business Owner',
    initials: 'JM',
    quote:
      'I started with a small savings account and eventually qualified for a development loan. Today, I run a successful produce business in Rukungiri town. This SACCO truly believes in its members.',
    rating: 5,
  },
  {
    name: 'Sarah Kemigisha',
    role: 'Teacher & Mother',
    initials: 'SK',
    quote:
      'The school fees loan has been a lifesaver for my family. My children\'s education has never been interrupted. The process is simple and the staff are incredibly supportive.',
    rating: 5,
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

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? 'fill-[#D4A017] text-[#D4A017]' : 'text-gray-300'
          }`}
        />
      ))}
    </div>
  )
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div
      variants={cardVariants}
      className="group flex flex-col bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#D4A017]/30"
      style={{
        borderLeft: '4px solid #D4A017',
      }}
    >
      {/* Quote icon */}
      <div className="mb-4">
        <Quote className="w-8 h-8 text-[#D4A017]" />
      </div>

      {/* Quote text */}
      <p className="text-gray-600 italic leading-relaxed mb-6 flex-grow text-sm md:text-base">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Rating */}
      <div className="mb-4">
        <StarRating rating={testimonial.rating} />
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        {/* Avatar with initials */}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
          style={{ backgroundColor: '#D4A017' }}
        >
          {testimonial.initials}
        </div>
        <div>
          <h4 className="font-semibold text-gray-900 text-sm md:text-base">
            {testimonial.name}
          </h4>
          <p className="text-xs md:text-sm text-gray-500">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }, [])

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [nextSlide])

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide uppercase mb-4 bg-[#D4A017]/10 text-[#D4A017]">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            What Our Members Say
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Hear from the people whose lives have been transformed through our financial services.
          </p>
        </motion.div>

        {/* Desktop: 3 columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </motion.div>

        {/* Mobile: auto-rotating carousel */}
        <div className="md:hidden">
          <div className="relative overflow-hidden">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              <TestimonialCard testimonial={testimonials[activeIndex]} />
            </motion.div>
          </div>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-[#0F5132] w-6'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
