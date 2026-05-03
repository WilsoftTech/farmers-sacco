'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Users, TrendingUp, Calendar, Award } from 'lucide-react'
import CountUp from 'react-countup'
import { Button } from '@/components/ui/button'
import { useAppStore } from '@/lib/store'

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=1920&q=80',
    headline: 'Empowering Farmers Through Financial Growth',
  },
  {
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80',
    headline: 'Your Trusted SACCO in Western Uganda',
  },
  {
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1920&q=80',
    headline: 'Building Prosperity Together',
  },
  {
    image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1920&q=80',
    headline: 'Growing Communities, Securing Futures',
  },
]

const stats = [
  {
    icon: Users,
    value: 15000,
    suffix: '+',
    label: 'Members',
  },
  {
    icon: TrendingUp,
    value: 5,
    suffix: 'B+',
    prefix: 'UGX ',
    label: 'Assets',
  },
  {
    icon: Calendar,
    value: 12,
    suffix: '+',
    label: 'Years',
  },
  {
    icon: Award,
    value: 98,
    suffix: '%',
    label: 'Loan Recovery',
  },
]

const headlineVariants = {
  enter: {
    opacity: 0,
    y: 30,
    filter: 'blur(10px)',
  },
  center: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: 'blur(6px)',
    transition: {
      duration: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
}

const subtitleVariants = {
  enter: {
    opacity: 0,
    y: 15,
  },
  center: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: 0.3,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.4,
    },
  },
}

const ctaVariants = {
  enter: {
    opacity: 0,
    y: 15,
  },
  center: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.5,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.3,
    },
  },
}

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const { setCurrentPage } = useAppStore()

  const advanceSlide = useCallback(() => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setCurrentSlide((prev) => (prev + 1) % slides.length)
      setTimeout(() => setIsTransitioning(false), 800)
    }
  }, [isTransitioning])

  useEffect(() => {
    const interval = setInterval(advanceSlide, 5000)
    return () => clearInterval(interval)
  }, [advanceSlide])

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col">
      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            {/* Ken Burns Effect Container */}
            <motion.div
              initial={{ scale: 1 }}
              animate={{ scale: 1.12 }}
              transition={{
                duration: 6,
                ease: 'linear',
              }}
              className="absolute inset-0"
            >
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/75 z-[1]" />

        {/* Side Vignette */}
        <div className="absolute inset-0 z-[1]" style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)',
        }} />
      </div>

      {/* Slide Indicators */}
      <div className="absolute top-8 right-8 z-20 flex flex-col gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isTransitioning && index !== currentSlide) {
                setIsTransitioning(true)
                setCurrentSlide(index)
                setTimeout(() => setIsTransitioning(false), 800)
              }
            }}
            className="group relative h-1.5 w-8 rounded-full transition-all duration-500 overflow-hidden"
            aria-label={`Go to slide ${index + 1}`}
          >
            <div className="absolute inset-0 rounded-full bg-white/25" />
            <motion.div
              className="absolute inset-0 rounded-full bg-amber-400 origin-left"
              initial={{ scaleX: 0 }}
              animate={{
                scaleX: index === currentSlide ? 1 : 0,
              }}
              transition={{
                duration: index === currentSlide ? 5 : 0.3,
                ease: 'linear',
              }}
            />
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
          {/* Decorative Top Accent */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: '4rem' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-0.5 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent"
          />

          {/* Animated Headline */}
          <div className="min-h-[5rem] sm:min-h-[6rem] md:min-h-[7rem] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.h1
                key={currentSlide}
                variants={headlineVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight"
              >
                {slides[currentSlide].headline}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Subtitle */}
          <AnimatePresence mode="wait">
            <motion.p
              key={`subtitle-${currentSlide}`}
              variants={subtitleVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed"
            >
              Rukungiri Farmers SACCO provides trusted savings, affordable loans,
              and agricultural financing to uplift farming communities across
              Rukungiri Municipality and beyond.
            </motion.p>
          </AnimatePresence>

          {/* CTA Buttons */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`cta-${currentSlide}`}
              variants={ctaVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
            >
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <Button
                  onClick={() => setCurrentPage('savings')}
                  size="lg"
                  className="bg-emerald-600 hover:bg-amber-500 text-white font-semibold px-8 py-6 text-base sm:text-lg rounded-lg shadow-lg shadow-emerald-600/25 hover:shadow-amber-500/30 transition-colors duration-300 cursor-pointer"
                >
                  Open Account
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <Button
                  onClick={() => setCurrentPage('loans')}
                  size="lg"
                  variant="outline"
                  className="border-2 border-amber-400/70 bg-transparent hover:bg-amber-400/10 text-white hover:text-amber-50 font-semibold px-8 py-6 text-base sm:text-lg rounded-lg transition-all duration-300 cursor-pointer"
                >
                  Apply for Loan
                </Button>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentPage('membership')}
                className="text-amber-400 hover:text-amber-300 font-medium text-sm sm:text-base underline underline-offset-4 hover:underline-offset-8 transition-all duration-300 cursor-pointer"
              >
                Become a Member →
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Statistics Cards */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 40, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 1 + index * 0.15,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className="group relative"
                >
                  <div className="relative rounded-xl p-4 sm:p-5 backdrop-blur-xl bg-white/[0.08] border border-white/[0.12] hover:bg-white/[0.14] hover:border-amber-400/30 transition-all duration-500 cursor-default shadow-xl shadow-black/10">
                    {/* Glassmorphism inner glow */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none" />
                    
                    <div className="relative flex flex-col items-center text-center gap-2 sm:gap-3">
                      <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-amber-400/10 group-hover:bg-amber-400/20 transition-colors duration-300">
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight">
                          {stat.prefix}
                          <CountUp
                            end={stat.value}
                            duration={2.5}
                            delay={1.5 + index * 0.15}
                            separator=","
                            useEasing
                          />
                          {stat.suffix}
                        </div>
                        <div className="text-xs sm:text-sm text-white/60 mt-0.5 font-medium uppercase tracking-wider">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.8 }}
      >
        <span className="text-white/40 text-xs tracking-widest uppercase font-medium">
          Scroll
        </span>
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <ChevronDown className="w-5 h-5 text-amber-400/70" />
        </motion.div>
      </motion.div>
    </section>
  )
}
