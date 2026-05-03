'use client'

import { motion } from 'framer-motion'

interface TeamMember {
  name: string
  role: string
  initials: string
  bio: string
}

const teamMembers: TeamMember[] = [
  {
    name: 'Moses Kahumu',
    role: 'Board Chairperson',
    initials: 'MK',
    bio: 'Over 20 years of experience in cooperative management and agricultural development.',
  },
  {
    name: 'Grace Katushabe',
    role: 'General Manager',
    initials: 'GK',
    bio: 'A seasoned financial professional with expertise in microfinance and cooperative banking.',
  },
  {
    name: 'Robert Mugisha',
    role: 'Loans Manager',
    initials: 'RM',
    bio: 'Specialized in agricultural financing with a passion for empowering rural communities.',
  },
  {
    name: 'Annet Kembabazi',
    role: 'Savings & Finance Manager',
    initials: 'AK',
    bio: 'Dedicated to building sustainable savings programs for members and their families.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export default function TeamSection() {
  return (
    <section id="team" className="py-20 md:py-28" style={{ backgroundColor: '#FFF8E7' }}>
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
            Our Leadership
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Meet the Team Behind Your SACCO
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Dedicated professionals committed to your financial growth and community development.
          </p>
        </motion.div>

        {/* Team grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group flex flex-col items-center text-center bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-transparent transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#0F5132]/30"
            >
              {/* Avatar with initials */}
              <div
                className="w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center text-2xl md:text-3xl font-bold text-white mb-5 transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg, #0F5132 0%, #198754 100%)',
                }}
              >
                {member.initials}
              </div>

              {/* Name */}
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1">
                {member.name}
              </h3>

              {/* Role */}
              <p className="text-sm md:text-base font-semibold mb-3" style={{ color: '#D4A017' }}>
                {member.role}
              </p>

              {/* Decorative green line */}
              <div
                className="w-12 h-1 rounded-full mb-4 transition-all duration-300 group-hover:w-16"
                style={{ backgroundColor: '#0F5132' }}
              />

              {/* Bio */}
              <p className="text-sm text-gray-600 leading-relaxed">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
