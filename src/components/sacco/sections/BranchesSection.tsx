'use client'

import { motion } from 'framer-motion'
import { Building2, Building, MapPin, Phone, Clock, Navigation } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const branches = [
  {
    name: 'Main Branch - Rukungiri Town',
    icon: Building2,
    address: 'Main Street, Rukungiri Municipality',
    phone: '+256 700 123 456',
    hours: 'Mon-Fri: 8AM-5PM, Sat: 9AM-1PM',
    mapQuery: 'Main+Street+Rukungiri+Municipality+Uganda',
  },
  {
    name: 'Kebisoni Branch',
    icon: Building,
    address: 'Kebisoni Trading Centre, Rukungiri District',
    phone: '+256 772 987 654',
    hours: 'Mon-Fri: 8AM-4PM',
    mapQuery: 'Kebisoni+Trading+Centre+Rukungiri+Uganda',
  },
  {
    name: 'Nyakishenyi Branch',
    icon: Building2,
    address: 'Nyakishenyi Trading Centre, Rukungiri District',
    phone: '+256 782 345 678',
    hours: 'Mon-Fri: 8AM-4PM',
    mapQuery: 'Nyakishenyi+Trading+Centre+Rukungiri+Uganda',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function BranchesSection() {
  return (
    <section id="branches" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-amber-100 text-amber-700 mb-4">
            Our Branches
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Find Us Near You
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Visit any of our branches for personalized service. Our friendly staff are ready
            to assist you with all your financial needs.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {branches.map((branch) => (
            <motion.div key={branch.name} variants={cardVariants}>
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6 flex flex-col h-full">
                  {/* Branch Header */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex-shrink-0 w-11 h-11 rounded-lg bg-emerald-100 flex items-center justify-center">
                      <branch.icon className="h-5 w-5 text-emerald-600" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg leading-snug">
                      {branch.name}
                    </h3>
                  </div>

                  {/* Branch Details */}
                  <div className="space-y-3 flex-1">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{branch.address}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{branch.phone}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{branch.hours}</p>
                    </div>
                  </div>

                  {/* Map Placeholder */}
                  <div className="mt-5 rounded-lg overflow-hidden border border-gray-200">
                    <div className="relative bg-emerald-50 h-32 flex items-center justify-center">
                      <div className="absolute inset-0 bg-emerald-100/50" />
                      <div className="relative text-center">
                        <MapPin className="h-6 w-6 text-emerald-600 mx-auto mb-1.5" />
                        <p className="text-emerald-700 text-xs font-medium mb-1.5">
                          {branch.name.split(' - ')[0]}
                        </p>
                        <a
                          href={`https://maps.google.com/?q=${branch.mapQuery}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 hover:text-emerald-900 transition-colors"
                        >
                          Open in Maps
                          <Navigation className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Get Directions Button */}
                  <div className="mt-4">
                    <Button
                      variant="outline"
                      className="w-full border-emerald-200 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-300 transition-colors"
                      onClick={() => {
                        window.open(
                          `https://maps.google.com/?q=${branch.mapQuery}`,
                          '_blank'
                        )
                      }}
                    >
                      <Navigation className="mr-2 h-4 w-4" />
                      Get Directions
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
