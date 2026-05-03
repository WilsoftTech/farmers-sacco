'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const newsItems = [
  {
    title: 'Annual General Meeting 2024',
    category: 'Announcement',
    date: 'December 15, 2024',
    excerpt:
      'Join us for our Annual General Meeting where we celebrate the year\'s achievements and plan for the future of our cooperative.',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80',
  },
  {
    title: 'New Digital Banking Platform Launched',
    category: 'Technology',
    date: 'November 20, 2024',
    excerpt:
      'We\'re excited to announce the launch of our new digital banking platform, making it easier than ever to manage your accounts online.',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
  },
  {
    title: 'Agriculture Loan Disbursement Hits Record',
    category: 'Agriculture',
    date: 'October 5, 2024',
    excerpt:
      'This quarter saw our highest ever agriculture loan disbursements, supporting over 2,000 farmers across Rukungiri District.',
    image:
      'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function NewsSection() {
  return (
    <section id="news" className="bg-white py-16 md:py-24">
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
            Latest News
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-3xl font-bold text-gray-900 md:text-4xl"
          >
            News &amp; Updates
          </motion.h2>
        </div>

        {/* News Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {newsItems.map((item) => (
            <motion.article
              key={item.title}
              variants={cardVariants}
              className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Category Badge */}
                <span className="absolute left-3 top-3 rounded-full bg-[#0F5132] px-3 py-1 text-xs font-semibold text-white">
                  {item.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="mb-2 text-sm font-medium text-[#D4A017]">
                  {item.date}
                </p>
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-600">
                  {item.excerpt}
                </p>
                <span className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0F5132] transition-colors hover:text-[#0F5132]/70">
                  Read More
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="mt-10 text-center"
        >
          <Button
            variant="outline"
            className="rounded-full border-[#0F5132] px-8 text-[#0F5132] hover:bg-[#0F5132] hover:text-white"
          >
            View All News
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
