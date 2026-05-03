'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, Search, ArrowRight, Calendar, Tag } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { Input } from '@/components/ui/input'
import NewsSection from '@/components/sacco/sections/NewsSection'

const categories = [
  'All',
  'Agriculture',
  'Technology',
  'Community',
  'Announcement',
  'Financial Tips',
]

const articles = [
  {
    title: 'Annual General Meeting 2024',
    category: 'Announcement',
    date: 'December 15, 2024',
    excerpt:
      'Join us for our Annual General Meeting where we celebrate the year\'s achievements and plan for the future of our cooperative.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80',
  },
  {
    title: 'New Digital Banking Platform Launched',
    category: 'Technology',
    date: 'November 20, 2024',
    excerpt:
      'We\'re excited to announce the launch of our new digital banking platform, making it easier than ever to manage your accounts online.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
  },
  {
    title: 'Agriculture Loan Disbursement Hits Record',
    category: 'Agriculture',
    date: 'October 5, 2024',
    excerpt:
      'This quarter saw our highest ever agriculture loan disbursements, supporting over 2,000 farmers across Rukungiri District.',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80',
  },
  {
    title: 'Financial Literacy Workshop in Kebisoni',
    category: 'Community',
    date: 'September 12, 2024',
    excerpt:
      'Over 150 community members attended our free financial literacy workshop covering savings, budgeting, and investment strategies.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80',
  },
  {
    title: '5 Smart Savings Tips for Farmers',
    category: 'Financial Tips',
    date: 'August 28, 2024',
    excerpt:
      'Discover practical savings strategies specifically designed for farming communities to build financial resilience throughout the year.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80',
  },
  {
    title: 'Coffee Farmers Benefit from New Partnership',
    category: 'Agriculture',
    date: 'August 10, 2024',
    excerpt:
      'Our new partnership with Uganda Coffee Development Authority opens doors for better market access and training for our members.',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=600&q=80',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}

export default function NewsPage() {
  const { setCurrentPage } = useAppStore()
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory
    const matchesSearch =
      !searchQuery ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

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
            News & Updates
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
            <span className="text-amber-300 font-medium">News</span>
          </motion.div>
        </div>
      </section>

      {/* News Section from homepage */}
      <NewsSection />

      {/* Latest Articles with Sidebar */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Latest Articles</h2>
            <p className="mt-3 text-gray-600">Stay informed with our latest news, tips, and community updates.</p>
          </motion.div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Articles Grid */}
            <div className="lg:col-span-3">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 gap-6"
              >
                {filteredArticles.map((article) => (
                  <motion.article
                    key={article.title}
                    variants={cardVariants}
                    className="group overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white">
                        {article.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 text-xs text-gray-500 mb-2">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {article.date}
                        </span>
                      </div>
                      <h3 className="mb-2 text-lg font-bold text-gray-900 leading-snug">
                        {article.title}
                      </h3>
                      <p className="mb-4 text-sm leading-relaxed text-gray-600 line-clamp-3">
                        {article.excerpt}
                      </p>
                      <span className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 transition-colors">
                        Read More
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </motion.article>
                ))}
              </motion.div>

              {filteredArticles.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <p className="text-lg">No articles found matching your criteria.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Search */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-3">Search Articles</h4>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 h-10"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <Tag className="h-4 w-4 text-green-600" />
                  Categories
                </h4>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                        selectedCategory === category
                          ? 'bg-green-700 text-white'
                          : 'text-gray-600 hover:bg-green-50 hover:text-green-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                <h4 className="font-bold text-green-800 mb-3">Quick Links</h4>
                <div className="space-y-2">
                  {[
                    { label: 'Membership', page: 'membership' as const },
                    { label: 'Loan Products', page: 'loans' as const },
                    { label: 'Savings Products', page: 'savings' as const },
                    { label: 'Contact Us', page: 'contact' as const },
                  ].map((link) => (
                    <button
                      key={link.page}
                      onClick={() => setCurrentPage(link.page)}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-green-700 hover:bg-green-100 transition-colors duration-200"
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
