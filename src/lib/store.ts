import { create } from 'zustand'

export type PageId = 
  | 'home'
  | 'about'
  | 'services'
  | 'savings'
  | 'loans'
  | 'membership'
  | 'agriculture'
  | 'news'
  | 'gallery'
  | 'downloads'
  | 'faq'
  | 'contact'
  | 'careers'
  | 'branches'
  | 'digital-banking'

interface AppState {
  currentPage: PageId
  setCurrentPage: (page: PageId) => void
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void
  megaMenuOpen: string | null
  setMegaMenuOpen: (menu: string | null) => void
}

export const useAppStore = create<AppState>((set) => ({
  currentPage: 'home',
  setCurrentPage: (page) => set({ currentPage: page, mobileMenuOpen: false }),
  mobileMenuOpen: false,
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  megaMenuOpen: null,
  setMegaMenuOpen: (menu) => set({ megaMenuOpen: menu }),
}))
