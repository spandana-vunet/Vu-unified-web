import { create } from 'zustand'
import { websites as defaultWebsites } from '../data/websites'
import type { Website, Category } from '../data/websites'

interface WebsiteStore {
  websites: Website[]
  searchQuery: string
  selectedCategory: string
  sortMode: 'clicks' | 'alpha' | 'custom'
  
  setSearch: (query: string) => void
  setCategory: (category: string) => void
  setSortMode: (mode: 'clicks' | 'alpha' | 'custom') => void
  addWebsite: (site: Omit<Website, 'id' | 'clickCount' | 'orderIndex'>) => void
  updateWebsite: (id: string, changes: Partial<Omit<Website, 'id' | 'clickCount'>>) => void
  removeWebsite: (id: string) => void
  incrementClick: (id: string) => void
  reorder: (activeId: string, overId: string) => void
}

export const useWebsiteStore = create<WebsiteStore>()((set) => ({
  websites: defaultWebsites.map((site, index) => ({
    ...site,
    orderIndex: index,
  })),
  searchQuery: '',
  selectedCategory: 'All',
  sortMode: 'custom',

  setSearch: (query) => set({ searchQuery: query }),
  setCategory: (category) => set({ selectedCategory: category }),
  setSortMode: (sortMode) => set({ sortMode }),

  addWebsite: (site) =>
    set((state) => ({
      websites: [
        ...state.websites,
        {
          ...site,
          id: Math.random().toString(36).substring(2, 15),
          clickCount: 0,
          orderIndex: state.websites.length,
        },
      ],
    })),

  updateWebsite: (id, changes) =>
    set((state) => ({
      websites: state.websites.map((site) =>
        site.id === id ? { ...site, ...changes } : site
      ),
    })),

  removeWebsite: (id) =>
    set((state) => ({
      websites: state.websites.filter((site) => site.id !== id),
    })),

  incrementClick: (id) =>
    set((state) => ({
      websites: state.websites.map((site) =>
        site.id === id ? { ...site, clickCount: site.clickCount + 1 } : site
      ),
    })),

  reorder: (activeId, overId) =>
    set((state) => {
      const activeIndex = state.websites.findIndex((site) => site.id === activeId)
      const overIndex = state.websites.findIndex((site) => site.id === overId)

      if (activeIndex === -1 || overIndex === -1) return state

      const newWebsites = [...state.websites]
      const [moved] = newWebsites.splice(activeIndex, 1)
      newWebsites.splice(overIndex, 0, moved)

      const reordered = newWebsites.map((site, index) => ({
        ...site,
        orderIndex: index,
      }))

      return { websites: reordered }
    }),
}))
