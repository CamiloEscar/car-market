import { create } from 'zustand'

export interface FilterState {
  brand: string
  yearMin: string
  yearMax: string
  priceMin: string
  priceMax: string
}

interface CarStore {
  searchQuery: string
  filters: FilterState
  setSearchQuery: (query: string) => void
  setFilters: (filters: FilterState) => void
  clearFilters: () => void
}

export const useCarStore = create<CarStore>((set) => ({
  searchQuery: '',
  filters: {
    brand: '',
    yearMin: '',
    yearMax: '',
    priceMin: '',
    priceMax: '',
  },
  setSearchQuery: (query) => set({ searchQuery: query }),
  setFilters: (filters) => set({ filters }),
  clearFilters: () => set({
    searchQuery: '',
    filters: {
      brand: '',
      yearMin: '',
      yearMax: '',
      priceMin: '',
      priceMax: '',
    },
  }),
}))
