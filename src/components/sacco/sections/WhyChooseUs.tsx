'use client';

import { motion } from 'framer-motion';
import { Heart, Percent, Zap, Shield, Globe, Smartphone } from 'lucide-react';

const benefits = [
  {
    icon: Heart,
    title: 'Farmer-Focused',
    description: 'Products specifically designed for agricultural communities and farming needs.',
  },
  {
    icon: Percent,
    title: 'Competitive Rates',
    description: 'Some of the best interest rates in the region for both savings and loans.',
  },
  {
    icon: Zap,
    title: 'Quick Processing',
    description: 'Loan applications processed within 48 hours for qualified members.',
  },
  {
    icon: Shield,
    title: 'Secure & Regulated',
    description: 'Licensed by Uganda Microfinance Regulatory Authority for your peace of mind.',
  },
  {
    icon: Globe,
    title: 'Community Impact',
    description: 'Every transaction contributes to community development and empowerment.',
  },
  {
    icon: Smartphone,
    title: 'Digital Access',
    description: 'Check balances, apply for loans, and manage accounts online anytime.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center md:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="mb-3 inline-block rounded-full bg-[#D4A017]/10 px-4 py-1.5 text-sm font-semibold text-[#D4A017]"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-3xl font-bold text-gray-900 md:text-4xl"
          >
            The Rukungiri Farmers SACCO Advantage
          </motion.h2>
        </div>

        {/* Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map((benefit) => {
            const IconComponent = benefit.icon;
            return (
              <motion.div
                key={benefit.title}
                variants={itemVariants}
                className="group rounded-xl border border-gray-100 bg-white p-6 transition-all duration-300 hover:bg-[#0F5132]/5 hover:shadow-md"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0F5132] transition-colors duration-300 group-hover:bg-[#0F5132]/90">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 text-lg font-bold text-gray-900">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
