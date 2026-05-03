'use client'

import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAppStore, type PageId } from '@/lib/store'
import { cn } from '@/lib/utils'
import Navbar from '@/components/sacco/layout/Navbar'
import Footer from '@/components/sacco/layout/Footer'

// Home page sections
import HeroSection from '@/components/sacco/sections/HeroSection'
import AboutPreview from '@/components/sacco/sections/AboutPreview'
import ServicesGrid from '@/components/sacco/sections/ServicesGrid'
import SavingsSection from '@/components/sacco/sections/SavingsSection'
import LoansSection from '@/components/sacco/sections/LoansSection'
import AgricultureSection from '@/components/sacco/sections/AgricultureSection'
import WhyChooseUs from '@/components/sacco/sections/WhyChooseUs'
import StatsSection from '@/components/sacco/sections/StatsSection'
import TestimonialsSection from '@/components/sacco/sections/TestimonialsSection'
import TeamSection from '@/components/sacco/sections/TeamSection'
import NewsSection from '@/components/sacco/sections/NewsSection'
import FaqSection from '@/components/sacco/sections/FaqSection'
import FinancialLiteracy from '@/components/sacco/sections/FinancialLiteracy'
import CtaBanner from '@/components/sacco/sections/CtaBanner'
import NewsletterSection from '@/components/sacco/sections/NewsletterSection'
import DownloadsSection from '@/components/sacco/sections/DownloadsSection'
import BranchesSection from '@/components/sacco/sections/BranchesSection'
import GallerySection from '@/components/sacco/sections/GallerySection'
import ContactSection from '@/components/sacco/sections/ContactSection'

// Individual page components
import AboutPage from '@/components/sacco/pages/AboutPage'
import ServicesPage from '@/components/sacco/pages/ServicesPage'
import SavingsPage from '@/components/sacco/pages/SavingsPage'
import LoansPage from '@/components/sacco/pages/LoansPage'
import MembershipPage from '@/components/sacco/pages/MembershipPage'
import AgriculturePage from '@/components/sacco/pages/AgriculturePage'
import NewsPage from '@/components/sacco/pages/NewsPage'
import GalleryPage from '@/components/sacco/pages/GalleryPage'
import DownloadsPage from '@/components/sacco/pages/DownloadsPage'
import FaqPage from '@/components/sacco/pages/FaqPage'
import ContactPage from '@/components/sacco/pages/ContactPage'
import CareersPage from '@/components/sacco/pages/CareersPage'
import BranchesPage from '@/components/sacco/pages/BranchesPage'
import DigitalBankingPage from '@/components/sacco/pages/DigitalBankingPage'

// WhatsApp floating button
import { MessageCircle } from 'lucide-react'

const pageComponents: Record<PageId, React.ComponentType> = {
  home: HomePage,
  about: AboutPage,
  services: ServicesPage,
  savings: SavingsPage,
  loans: LoansPage,
  membership: MembershipPage,
  agriculture: AgriculturePage,
  news: NewsPage,
  gallery: GalleryPage,
  downloads: DownloadsPage,
  faq: FaqPage,
  contact: ContactPage,
  careers: CareersPage,
  branches: BranchesPage,
  'digital-banking': DigitalBankingPage,
}

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesGrid />
      <SavingsSection />
      <LoansSection />
      <AgricultureSection />
      <WhyChooseUs />
      <StatsSection />
      <TestimonialsSection />
      <TeamSection />
      <FinancialLiteracy />
      <NewsSection />
      <FaqSection />
      <CtaBanner />
      <GallerySection />
      <DownloadsSection />
      <BranchesSection />
      <NewsletterSection />
      <ContactSection />
    </>
  )
}

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2 } },
}

export default function Home() {
  const { currentPage, setCurrentPage } = useAppStore()

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [currentPage])

  const PageComponent = pageComponents[currentPage] || HomePage

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className={cn(
        'flex-1',
        // Add top padding on all pages except home so content isn't hidden behind the fixed navbar.
        // Home page HeroSection is full-screen and designed to go under the navbar.
        currentPage !== 'home' && 'pt-20 md:pt-24'
      )}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <PageComponent />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/256700123456?text=Hello%20Rukungiri%20Farmers%20SACCO"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  )
}
