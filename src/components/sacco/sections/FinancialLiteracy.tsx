'use client';

import { motion } from 'framer-motion';
import { PiggyBank, TrendingUp, Sprout, GraduationCap, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const programs = [
  {
    icon: PiggyBank,
    title: 'Savings & Budgeting Workshops',
  },
  {
    icon: TrendingUp,
    title: 'Investment Planning Seminars',
  },
  {
    icon: Sprout,
    title: 'Agricultural Business Training',
  },
  {
    icon: GraduationCap,
    title: 'Youth Financial Education',
  },
];

const stats = [
  { value: '500+', label: 'Workshops Conducted' },
  { value: '10,000+', label: 'Members Trained' },
];

export default function FinancialLiteracy() {
  return (
    <section
      id="financial-literacy"
      className="relative overflow-hidden bg-gradient-to-br from-[#FFF8E7] via-[#FFFDF5] to-[#E8F5E9] py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-3 inline-block rounded-full bg-[#D4A017]/15 px-4 py-1.5 text-sm font-semibold text-[#D4A017]">
              Financial Literacy
            </span>
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Empowering Through Knowledge
            </h2>
            <p className="mb-8 max-w-lg text-base leading-relaxed text-gray-600">
              We believe financial literacy is the foundation of prosperity. Our
              programs equip members with skills to make informed financial
              decisions.
            </p>

            {/* Program Highlights */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {programs.map((program, index) => {
                const IconComponent = program.icon;
                return (
                  <motion.div
                    key={program.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    className="flex items-center gap-3 rounded-lg bg-white/70 p-3 shadow-sm backdrop-blur-sm"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F5132]/10">
                      <IconComponent className="h-5 w-5 text-[#0F5132]" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">
                      {program.title}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA Button */}
            <Button className="rounded-full bg-[#D4A017] px-8 py-3 text-white shadow-md hover:bg-[#B8880F]">
              Join a Workshop
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>

          {/* Right Decorative Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative flex items-center justify-center"
          >
            {/* Decorative Circles */}
            <div className="relative h-80 w-80 md:h-96 md:w-96">
              {/* Large outer circle */}
              <div className="absolute inset-0 rounded-full bg-[#0F5132]/5" />
              {/* Medium circle */}
              <div className="absolute inset-8 rounded-full bg-[#0F5132]/10" />
              {/* Inner circle */}
              <div className="absolute inset-16 flex items-center justify-center rounded-full bg-[#0F5132]/15">
                <div className="text-center">
                  <div className="flex flex-col items-center gap-4">
                    {stats.map((stat, index) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.5,
                          delay: 0.4 + index * 0.2,
                        }}
                        className="text-center"
                      >
                        <p className="text-3xl font-bold text-[#0F5132] md:text-4xl">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-sm font-medium text-gray-600">
                          {stat.label}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Gold accent circles */}
              <div className="absolute -right-4 top-12 h-16 w-16 rounded-full bg-[#D4A017]/20" />
              <div className="absolute -left-2 bottom-16 h-12 w-12 rounded-full bg-[#D4A017]/15" />
              <div className="absolute right-8 -bottom-2 h-10 w-10 rounded-full bg-[#0F5132]/10" />

              {/* Floating small dots */}
              <div className="absolute left-4 top-6 h-3 w-3 rounded-full bg-[#D4A017]/40" />
              <div className="absolute right-12 top-4 h-2 w-2 rounded-full bg-[#0F5132]/30" />
              <div className="absolute bottom-8 left-12 h-2.5 w-2.5 rounded-full bg-[#D4A017]/30" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
