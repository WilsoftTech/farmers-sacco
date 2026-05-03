'use client'

import React, { useEffect, useState, useCallback, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion'
import { useAppStore, type PageId } from '@/lib/store'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  UserPlus,
  FileText,
  Sprout,
  Landmark,
  PiggyBank,
  Wheat,
  Smartphone,
  Newspaper,
  Image,
  Download,
  HelpCircle,
  MapPin,
  Briefcase,
  Home,
  Users,
  BookOpen,
  ArrowRight,
  Facebook,
  Twitter,
  Instagram,
  Mail,
} from 'lucide-react'

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface MegaMenuItem {
  label: string
  pageId: PageId
  description: string
  icon: React.ElementType
}

interface NavItem {
  label: string
  pageId: PageId
  megaMenu?: MegaMenuItem[]
  icon?: React.ElementType
}

// ─────────────────────────────────────────────
// Navigation data
// ─────────────────────────────────────────────

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', pageId: 'home', icon: Home },
  { label: 'About Us', pageId: 'about', icon: Users },
  {
    label: 'Services',
    pageId: 'services',
    icon: Landmark,
    megaMenu: [
      { label: 'Savings Products', pageId: 'savings', description: 'Secure your future with flexible savings accounts', icon: PiggyBank },
      { label: 'Loan Products', pageId: 'loans', description: 'Affordable loans tailored for your needs', icon: Landmark },
      { label: 'Agriculture Financing', pageId: 'agriculture', description: 'Specialized funding for farming activities', icon: Wheat },
      { label: 'Digital Banking', pageId: 'digital-banking', description: 'Bank anytime, anywhere with our digital tools', icon: Smartphone },
    ],
  },
  { label: 'Membership', pageId: 'membership', icon: UserPlus },
  {
    label: 'Resources',
    pageId: 'news',
    icon: BookOpen,
    megaMenu: [
      { label: 'News & Blog', pageId: 'news', description: 'Latest updates and financial insights', icon: Newspaper },
      { label: 'Gallery', pageId: 'gallery', description: 'Photos from our community events', icon: Image },
      { label: 'Downloads', pageId: 'downloads', description: 'Forms, reports, and documents', icon: Download },
      { label: 'FAQ', pageId: 'faq', description: 'Frequently asked questions answered', icon: HelpCircle },
    ],
  },
  { label: 'Contact', pageId: 'contact', icon: Phone },
  {
    label: 'More',
    pageId: 'branches',
    icon: Sprout,
    megaMenu: [
      { label: 'Branches', pageId: 'branches', description: 'Find our office locations near you', icon: MapPin },
      { label: 'Careers', pageId: 'careers', description: 'Join our growing team', icon: Briefcase },
    ],
  },
]

// ─────────────────────────────────────────────
// Color constants
// ─────────────────────────────────────────────

const SACCO_GREEN = '#0F5132'
const SACCO_GOLD = '#D4A017'
const SACCO_GREEN_LIGHT = '#1A7A4E'
const SACCO_GREEN_DARK = '#0A3D26'

// ─────────────────────────────────────────────
// Scroll Progress Bar
// ─────────────────────────────────────────────

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const [width, setWidth] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setWidth(latest * 100)
  })

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[100] h-[3px]"
      style={{ background: 'rgba(0,0,0,0.05)' }}
    >
      <motion.div
        className="h-full origin-left"
        style={{
          width: `${width}%`,
          background: `linear-gradient(90deg, ${SACCO_GREEN}, ${SACCO_GOLD})`,
        }}
      />
    </div>
  )
}

// ─────────────────────────────────────────────
// Desktop Mega Menu Dropdown
// ─────────────────────────────────────────────

function MegaMenuDropdown({
  items,
  isOpen,
  onItemClick,
  isScrolled,
}: {
  items: MegaMenuItem[]
  isOpen: boolean
  onItemClick: (pageId: PageId) => void
  isScrolled: boolean
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
          style={{ zIndex: 60 }}
        >
          {/* Arrow */}
          <div
            className="absolute top-[10px] left-1/2 -translate-x-1/2 h-3 w-3 rotate-45"
            style={{
              background: isScrolled ? '#ffffff' : `${SACCO_GREEN_DARK}ee`,
              borderTop: isScrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.1)',
              borderLeft: isScrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.1)',
            }}
          />
          <div
            className="rounded-2xl p-3 shadow-2xl"
            style={{
              background: isScrolled
                ? 'rgba(255,255,255,0.97)'
                : `linear-gradient(135deg, ${SACCO_GREEN_DARK}ee, ${SACCO_GREEN}dd)`,
              backdropFilter: 'blur(24px)',
              WebkitBackdropFilter: 'blur(24px)',
              border: isScrolled
                ? '1px solid rgba(0,0,0,0.06)'
                : '1px solid rgba(255,255,255,0.08)',
              minWidth: 360,
            }}
          >
            <div className="grid gap-0.5">
              {items.map((item, idx) => {
                const Icon = item.icon
                return (
                  <motion.button
                    key={item.pageId}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.15 }}
                    onClick={() => onItemClick(item.pageId)}
                    className={cn(
                      'group flex items-start gap-3.5 rounded-xl p-3 text-left transition-all duration-200',
                      isScrolled
                        ? 'hover:bg-sacco-green/5'
                        : 'hover:bg-white/10'
                    )}
                  >
                    <div
                      className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-200 group-hover:scale-105"
                      style={{
                        background: isScrolled ? 'rgba(15,81,50,0.08)' : 'rgba(255,255,255,0.08)',
                        color: isScrolled ? SACCO_GREEN : SACCO_GOLD,
                      }}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div
                        className={cn(
                          'text-sm font-semibold transition-colors duration-200 flex items-center',
                          isScrolled ? 'text-sacco-green' : 'text-white'
                        )}
                      >
                        {item.label}
                        <ArrowRight
                          className="ml-1 h-3 w-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                          style={{ color: isScrolled ? SACCO_GREEN : SACCO_GOLD }}
                        />
                      </div>
                      <div
                        className={cn(
                          'mt-0.5 text-xs leading-relaxed',
                          isScrolled ? 'text-gray-500' : 'text-white/50'
                        )}
                      >
                        {item.description}
                      </div>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─────────────────────────────────────────────
// Desktop Nav Item
// ─────────────────────────────────────────────

function DesktopNavItem({
  item,
  isActive,
  isScrolled,
  onNavigate,
  openMegaMenu,
  megaMenuOpen,
}: {
  item: NavItem
  isActive: boolean
  isScrolled: boolean
  onNavigate: (pageId: PageId) => void
  openMegaMenu: (label: string | null) => void
  megaMenuOpen: string | null
}) {
  const isMegaOpen = megaMenuOpen === item.label
  const hasMega = !!item.megaMenu

  const handleClick = () => {
    if (hasMega) {
      openMegaMenu(isMegaOpen ? null : item.label)
    } else {
      onNavigate(item.pageId)
    }
  }

  const handleMouseEnter = () => {
    if (hasMega) openMegaMenu(item.label)
  }

  const handleMouseLeave = () => {
    if (hasMega) openMegaMenu(null)
  }

  const textColor = isScrolled
    ? isActive
      ? SACCO_GREEN
      : 'rgba(15,81,50,0.7)'
    : isActive
      ? SACCO_GOLD
      : 'rgba(255,255,255,0.85)'

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.button
        onClick={handleClick}
        className="relative flex items-center gap-1 rounded-lg px-3 py-2 text-[14px] font-medium transition-colors duration-200"
        style={{ color: textColor }}
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.97 }}
      >
        <span className="whitespace-nowrap">{item.label}</span>
        {hasMega && (
          <motion.div
            animate={{ rotate: isMegaOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="h-3 w-3" />
          </motion.div>
        )}

        {/* Active underline */}
        {isActive && (
          <motion.div
            layoutId="navbar-active-indicator"
            className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full"
            style={{ background: isScrolled ? SACCO_GREEN : SACCO_GOLD }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          />
        )}

        {/* Hover background */}
        <motion.div
          className="absolute inset-0 rounded-lg pointer-events-none"
          style={{
            background: isScrolled
              ? 'rgba(15,81,50,0.05)'
              : 'rgba(255,255,255,0.06)',
          }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.15 }}
        />
      </motion.button>

      {hasMega && item.megaMenu && (
        <MegaMenuDropdown
          items={item.megaMenu}
          isOpen={isMegaOpen}
          onItemClick={(pageId) => {
            onNavigate(pageId)
            openMegaMenu(null)
          }}
          isScrolled={isScrolled}
        />
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// Animated Hamburger Icon
// ─────────────────────────────────────────────

function HamburgerIcon({ isOpen, isScrolled }: { isOpen: boolean; isScrolled: boolean }) {
  const color = isScrolled ? SACCO_GREEN : '#ffffff'

  return (
    <div className="relative w-6 h-6 flex items-center justify-center">
      <motion.span
        className="absolute block h-[2.5px] w-6 rounded-full"
        style={{ background: color }}
        animate={{
          top: isOpen ? '50%' : '35%',
          rotate: isOpen ? 45 : 0,
          translateY: isOpen ? '-50%' : '0%',
        }}
        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
      <motion.span
        className="absolute block h-[2.5px] w-6 rounded-full"
        style={{ background: color }}
        animate={{
          opacity: isOpen ? 0 : 1,
          scaleX: isOpen ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
      />
      <motion.span
        className="absolute block h-[2.5px] w-6 rounded-full"
        style={{ background: color }}
        animate={{
          bottom: isOpen ? '50%' : '35%',
          rotate: isOpen ? -45 : 0,
          translateY: isOpen ? '50%' : '0%',
        }}
        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </div>
  )
}

// ─────────────────────────────────────────────
// Mobile Drawer (Custom Full-Screen)
// ─────────────────────────────────────────────

function MobileDrawer({
  isOpen,
  onClose,
  onNavigate,
  isActivePage,
}: {
  isOpen: boolean
  onClose: () => void
  onNavigate: (pageId: PageId) => void
  isActivePage: (item: NavItem) => boolean
}) {
  const handleNavigate = (pageId: PageId) => {
    onNavigate(pageId)
    onClose()
  }

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dark overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="fixed top-0 left-0 bottom-0 z-[210] w-[85vw] max-w-[420px] flex flex-col"
            style={{
              background: `linear-gradient(180deg, ${SACCO_GREEN_DARK}, ${SACCO_GREEN})`,
            }}
          >
            {/* ── Drawer Header ── */}
            <div className="flex items-center justify-between px-6 py-5">
              <button
                onClick={() => handleNavigate('home')}
                className="flex items-center gap-3"
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${SACCO_GOLD}, #e6b82a)`,
                  }}
                >
                  <Sprout className="h-5 w-5" style={{ color: SACCO_GREEN_DARK }} />
                </div>
                <div>
                  <div className="text-lg font-bold leading-tight text-white">
                    Rukungiri Farmers
                  </div>
                  <div
                    className="text-[11px] font-bold tracking-[0.2em] uppercase"
                    style={{ color: SACCO_GOLD }}
                  >
                    SACCO
                  </div>
                </div>
              </button>

              {/* Close button */}
              <button
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition-all duration-200 hover:bg-white/20 hover:scale-105 active:scale-95"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" strokeWidth={2.5} />
              </button>
            </div>

            {/* ── Divider ── */}
            <div className="mx-6 h-px" style={{ background: `${SACCO_GOLD}25` }} />

            {/* ── Nav Items (scrollable) ── */}
            <div className="flex-1 overflow-y-auto px-4 py-4 overscroll-contain">
              <Accordion type="multiple" className="w-full space-y-1">
                {NAV_ITEMS.map((item, index) => {
                  const hasMega = !!item.megaMenu
                  const Icon = item.icon
                  const isActive = isActivePage(item)

                  if (hasMega && item.megaMenu) {
                    return (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 + index * 0.04, duration: 0.25 }}
                      >
                        <AccordionItem
                          value={item.label}
                          className="border-none rounded-xl overflow-hidden"
                        >
                          <AccordionTrigger
                            className={cn(
                              'py-3.5 px-4 rounded-xl text-[15px] font-medium transition-all duration-200 hover:no-underline',
                              isActive ? 'bg-white/10' : 'hover:bg-white/5'
                            )}
                            style={{ color: isActive ? SACCO_GOLD : 'rgba(255,255,255,0.85)' }}
                          >
                            <div className="flex items-center gap-3">
                              <div
                                className="flex h-8 w-8 items-center justify-center rounded-lg"
                                style={{
                                  background: isActive ? 'rgba(212,160,23,0.15)' : 'rgba(255,255,255,0.07)',
                                  color: isActive ? SACCO_GOLD : 'rgba(255,255,255,0.5)',
                                }}
                              >
                                <Icon className="h-4 w-4" />
                              </div>
                              {item.label}
                            </div>
                          </AccordionTrigger>
                          <AccordionContent className="pb-2 pt-1">
                            <div className="flex flex-col gap-1 pl-4">
                              {item.megaMenu.map((sub) => {
                                const SubIcon = sub.icon
                                return (
                                  <button
                                    key={sub.pageId}
                                    onClick={() => handleNavigate(sub.pageId)}
                                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-left transition-all duration-200 hover:bg-white/8 active:scale-[0.98]"
                                    style={{ color: 'rgba(255,255,255,0.7)' }}
                                  >
                                    <div
                                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                                      style={{
                                        background: 'rgba(212,160,23,0.08)',
                                        color: SACCO_GOLD,
                                        opacity: 0.8,
                                      }}
                                    >
                                      <SubIcon className="h-3.5 w-3.5" />
                                    </div>
                                    <div className="min-w-0">
                                      <div className="text-sm font-medium text-white/90">{sub.label}</div>
                                      <div className="text-[11px] text-white/40 leading-snug mt-0.5">{sub.description}</div>
                                    </div>
                                  </button>
                                )
                              })}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      </motion.div>
                    )
                  }

                  // Simple nav item (no mega menu)
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + index * 0.04, duration: 0.25 }}
                    >
                      <button
                        onClick={() => handleNavigate(item.pageId)}
                        className={cn(
                          'flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-left text-[15px] font-medium transition-all duration-200 active:scale-[0.98]',
                          isActive ? 'bg-white/10' : 'hover:bg-white/5'
                        )}
                        style={{ color: isActive ? SACCO_GOLD : 'rgba(255,255,255,0.85)' }}
                      >
                        <div
                          className="flex h-8 w-8 items-center justify-center rounded-lg"
                          style={{
                            background: isActive ? 'rgba(212,160,23,0.15)' : 'rgba(255,255,255,0.07)',
                            color: isActive ? SACCO_GOLD : 'rgba(255,255,255,0.5)',
                          }}
                        >
                          {Icon && <Icon className="h-4 w-4" />}
                        </div>
                        {item.label}
                      </button>
                    </motion.div>
                  )
                })}
              </Accordion>
            </div>

            {/* ── Divider ── */}
            <div className="mx-6 h-px" style={{ background: `${SACCO_GOLD}25` }} />

            {/* ── CTA Buttons ── */}
            <div className="px-5 py-5 space-y-3">
              <Button
                className="w-full gap-2.5 rounded-xl py-5 text-sm font-bold shadow-lg transition-all duration-200 hover:shadow-xl hover:scale-[1.01] active:scale-[0.99]"
                style={{
                  background: `linear-gradient(135deg, ${SACCO_GOLD}, #e6b82a)`,
                  color: SACCO_GREEN_DARK,
                  border: 'none',
                }}
                onClick={() => handleNavigate('membership')}
              >
                <UserPlus className="h-4 w-4" />
                Open Account
              </Button>
              <Button
                variant="outline"
                className="w-full gap-2.5 rounded-xl border-white/20 bg-white/5 py-5 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/12 hover:text-white hover:border-white/30 active:scale-[0.99]"
                onClick={() => handleNavigate('loans')}
              >
                <FileText className="h-4 w-4" />
                Apply for Loan
              </Button>
            </div>

            {/* ── Contact & Social ── */}
            <div className="px-5 pb-6">
              <div
                className="rounded-xl p-4"
                style={{ background: 'rgba(0,0,0,0.15)' }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <Phone className="h-3.5 w-3.5" style={{ color: SACCO_GOLD }} />
                  <span className="text-xs text-white/70">+256 700 123 456</span>
                </div>
                <div className="flex items-center gap-2.5 mb-4">
                  <Mail className="h-3.5 w-3.5" style={{ color: SACCO_GOLD }} />
                  <span className="text-xs text-white/70">info@rukungirifarmerssacco.co.ug</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/8 text-white/50 transition-colors hover:bg-white/15 hover:text-white cursor-pointer">
                    <Facebook className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/8 text-white/50 transition-colors hover:bg-white/15 hover:text-white cursor-pointer">
                    <Twitter className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/8 text-white/50 transition-colors hover:bg-white/15 hover:text-white cursor-pointer">
                    <Instagram className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ─────────────────────────────────────────────
// Main Navbar Component
// ─────────────────────────────────────────────

export default function Navbar() {
  const { currentPage, setCurrentPage, mobileMenuOpen, setMobileMenuOpen, megaMenuOpen, setMegaMenuOpen } = useAppStore()
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up')
  const lastScrollY = useRef(0)
  const [isNavHidden, setIsNavHidden] = useState(false)
  const tickingRef = useRef(false)

  // ── Scroll handler (optimized with rAF) ──
  useEffect(() => {
    const handleScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY

          // Scrolled state (past 50px triggers the solid background)
          setIsScrolled(currentScrollY > 50)

          // Hide/show on scroll direction (only after 300px)
          if (currentScrollY > 300) {
            if (currentScrollY > lastScrollY.current + 8) {
              setScrollDirection('down')
              setIsNavHidden(true)
            } else if (currentScrollY < lastScrollY.current - 8) {
              setScrollDirection('up')
              setIsNavHidden(false)
            }
          } else {
            setIsNavHidden(false)
          }

          lastScrollY.current = currentScrollY
          tickingRef.current = false
        })
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mega menu on click outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target.closest('[data-mega-menu-area]')) {
        setMegaMenuOpen(null)
      }
    }
    document.addEventListener('click', handleClick)
    return () => document.removeEventListener('click', handleClick)
  }, [setMegaMenuOpen])

  // Close mega menu on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(null)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [setMegaMenuOpen, setMobileMenuOpen])

  const handleNavigate = useCallback(
    (pageId: PageId) => {
      setCurrentPage(pageId)
      setMegaMenuOpen(null)
    },
    [setCurrentPage, setMegaMenuOpen]
  )

  const isActivePage = useCallback(
    (item: NavItem): boolean => {
      if (currentPage === item.pageId) return true
      if (item.megaMenu) {
        return item.megaMenu.some((sub) => sub.pageId === currentPage)
      }
      return false
    },
    [currentPage]
  )

  return (
    <>
      {/* Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* ── Navbar Container ── */}
      <motion.header
        className={cn(
          'fixed left-0 right-0 z-50 transition-all duration-500',
          isScrolled ? 'top-2' : 'top-0'
        )}
        initial={{ y: 0 }}
        animate={{ y: isNavHidden ? -120 : 0 }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        data-mega-menu-area
      >
        <div className={cn('mx-auto transition-all duration-500', isScrolled ? 'max-w-7xl px-4' : 'max-w-full px-4 sm:px-6 lg:px-8')}>
          <motion.nav
            className={cn(
              'relative flex items-center justify-between transition-all duration-500',
              isScrolled
                ? 'rounded-2xl px-4 lg:px-6 py-2.5'
                : 'rounded-none px-4 sm:px-6 lg:px-8 py-4 lg:py-5'
            )}
            style={{
              background: isScrolled
                ? 'rgba(255,255,255,0.92)'
                : `linear-gradient(135deg, ${SACCO_GREEN_DARK}dd, ${SACCO_GREEN}cc)`,
              backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'blur(12px)',
              WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'blur(12px)',
              boxShadow: isScrolled
                ? '0 4px 30px rgba(15,81,50,0.10), 0 1px 3px rgba(0,0,0,0.06)'
                : '0 1px 8px rgba(0,0,0,0.10)',
              border: isScrolled
                ? '1px solid rgba(15,81,50,0.08)'
                : '1px solid rgba(255,255,255,0.06)',
            }}
          >
            {/* ── Logo Section ── */}
            <motion.button
              onClick={() => handleNavigate('home')}
              className="flex shrink-0 items-center gap-2.5 sm:gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              style={{ focusVisibleRingColor: isScrolled ? SACCO_GREEN : SACCO_GOLD }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label="Go to homepage"
            >
              {/* Logo Icon */}
              <motion.div
                className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl shadow-md"
                style={{
                  background: `linear-gradient(135deg, ${SACCO_GOLD}, #e6b82a)`,
                }}
                animate={{
                  scale: isScrolled ? 0.9 : 1,
                }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <Sprout className="h-4.5 w-4.5 sm:h-5 sm:w-5" style={{ color: SACCO_GREEN_DARK }} />
              </motion.div>

              {/* SACCO Name */}
              <div className="flex flex-col justify-center min-w-0">
                <motion.div
                  className={cn(
                    'font-bold leading-tight tracking-tight truncate',
                    isScrolled ? 'text-sacco-green' : 'text-white'
                  )}
                  animate={{
                    fontSize: isScrolled ? '14px' : '16px',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="hidden sm:inline">Rukungiri Farmers</span>
                  <span className="sm:hidden">Rk Farmers</span>
                </motion.div>
                <motion.div
                  className={cn(
                    'font-bold tracking-[0.15em] uppercase',
                    isScrolled ? 'text-sacco-gold' : 'text-sacco-gold'
                  )}
                  animate={{
                    fontSize: isScrolled ? '9px' : '10px',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  SACCO
                </motion.div>
              </div>
            </motion.button>

            {/* ── Desktop Navigation Links ── */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
              {NAV_ITEMS.map((item) => (
                <DesktopNavItem
                  key={item.label}
                  item={item}
                  isActive={isActivePage(item)}
                  isScrolled={isScrolled}
                  onNavigate={handleNavigate}
                  openMegaMenu={setMegaMenuOpen}
                  megaMenuOpen={megaMenuOpen}
                />
              ))}
            </div>

            {/* ── Desktop CTA Buttons ── */}
            <div className="hidden lg:flex items-center gap-2">
              <Button
                size="sm"
                className={cn(
                  'gap-1.5 rounded-lg text-xs font-bold shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.03] active:scale-[0.97]',
                  isScrolled
                    ? 'text-white border-none'
                    : 'border-none'
                )}
                style={{
                  background: isScrolled
                    ? `linear-gradient(135deg, ${SACCO_GREEN}, ${SACCO_GREEN_LIGHT})`
                    : `linear-gradient(135deg, ${SACCO_GOLD}, #e6b82a)`,
                  color: isScrolled ? '#ffffff' : SACCO_GREEN_DARK,
                }}
                onClick={() => handleNavigate('membership')}
              >
                <UserPlus className="h-3.5 w-3.5" />
                Open Account
              </Button>
              <Button
                size="sm"
                variant="outline"
                className={cn(
                  'gap-1.5 rounded-lg text-xs font-bold backdrop-blur-sm transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]',
                  isScrolled
                    ? 'border-sacco-green/20 bg-sacco-green/5 text-sacco-green hover:bg-sacco-green/10 hover:text-sacco-green hover:border-sacco-green/30'
                    : 'border-white/20 bg-white/5 text-white hover:bg-white/12 hover:text-white hover:border-white/30'
                )}
                onClick={() => handleNavigate('loans')}
              >
                <FileText className="h-3.5 w-3.5" />
                Apply for Loan
              </Button>
            </div>

            {/* ── Mobile: Hamburger + Phone ── */}
            <div className="flex items-center gap-2 lg:hidden">
              {/* Phone shortcut */}
              <button
                onClick={() => handleNavigate('contact')}
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 active:scale-90',
                  isScrolled
                    ? 'bg-sacco-green/8 text-sacco-green hover:bg-sacco-green/12'
                    : 'bg-white/8 text-white/80 hover:bg-white/15 hover:text-white'
                )}
                aria-label="Contact us"
              >
                <Phone className="h-4.5 w-4.5" />
              </button>

              {/* Hamburger / Close button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 active:scale-90',
                  isScrolled
                    ? 'bg-sacco-green/8 text-sacco-green hover:bg-sacco-green/12'
                    : 'bg-white/8 text-white hover:bg-white/15'
                )}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
              >
                <HamburgerIcon isOpen={mobileMenuOpen} isScrolled={isScrolled} />
              </button>
            </div>
          </motion.nav>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ── */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
        isActivePage={isActivePage}
      />

      {/* ── Navbar Spacer (only when at top, so hero doesn't jump) ── */}
      {!isScrolled && (
        <div className="h-0" />
      )}
    </>
  )
}
