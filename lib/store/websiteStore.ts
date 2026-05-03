import { create } from 'zustand'
import type { Website, Category } from '../data/websites'

let fs: any = null
let path: any = null

if (typeof window === 'undefined') {
  fs = require('fs')
  path = require('path')
}

const websitesPath = typeof window === 'undefined' 
  ? path.join(process.cwd(), 'lib/data/websites.json')
  : null

function saveWebsitesToFile(websites: Website[]) {
  if (typeof window !== 'undefined' || !fs || !websitesPath) return
  try {
    fs.writeFileSync(websitesPath, JSON.stringify(websites, null, 2))
  } catch (err) {
    console.error('Error saving websites to file:', err)
  }
}

interface WebsiteStore {
  websites: Website[]
  searchQuery: string
  selectedCategory: string
  sortMode: 'clicks' | 'alpha' | 'custom'
  loaded: boolean
  
  setSearch: (query: string) => void
  setCategory: (category: string) => void
  setSortMode: (mode: 'clicks' | 'alpha' | 'custom') => void
  loadWebsites: () => Promise<void>
  addWebsite: (site: Omit<Website, 'id' | 'clickCount' | 'orderIndex'>) => void
  updateWebsite: (id: string, changes: Partial<Omit<Website, 'id' | 'clickCount'>>) => void
  removeWebsite: (id: string) => void
  incrementClick: (id: string) => void
  reorder: (activeId: string, overId: string) => void
}

export const useWebsiteStore = create<WebsiteStore>()((set) => ({
  websites: typeof window === 'undefined' 
    ? require('../data/websites.json').map((site: any, index: number) => ({
        ...site,
        category: site.category as Category,
        orderIndex: index,
      }))
    : [],
  searchQuery: '',
  selectedCategory: 'All',
  sortMode: 'custom',
  loaded: typeof window === 'undefined',

  setSearch: (query) => set({ searchQuery: query }),
  setCategory: (category) => set({ selectedCategory: category }),
  setSortMode: (sortMode) => set({ sortMode }),
  
  loadWebsites: async () => {
    try {
      const res = await fetch('/api/websites')
      const data: Website[] = await res.json()
      set({
        websites: data.map((site, index) => ({
          ...site,
          category: site.category as Category,
          orderIndex: index,
        })),
        loaded: true,
      })
    } catch (err) {
      console.error('Error loading websites:', err)
    }
  },

  addWebsite: (site) =>
    set((state) => {
      const newWebsites = [
        ...state.websites,
        {
          ...site,
          id: Math.random().toString(36).substring(2, 15),
          clickCount: 0,
          orderIndex: state.websites.length,
        },
      ]
      saveWebsitesToFile(newWebsites)
      fetch('/api/websites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(site),
        credentials: 'include',
      }).catch(() => {})
      return { websites: newWebsites }
    }),

  updateWebsite: (id, changes) =>
    set((state) => {
      const newWebsites = state.websites.map((site) =>
        site.id === id ? { ...site, ...changes } : site
      )
      saveWebsitesToFile(newWebsites)
      fetch(`/api/websites?id=${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(changes),
        credentials: 'include',
      }).catch(() => {})
      return { websites: newWebsites }
    }),

  removeWebsite: (id) =>
    set((state) => {
      const newWebsites = state.websites.filter((site) => site.id !== id)
      saveWebsitesToFile(newWebsites)
      fetch(`/api/websites?id=${id}`, {
        method: 'DELETE',
        credentials: 'include',
      }).catch(() => {})
      return { websites: newWebsites }
    }),

  incrementClick: (id) =>
    set((state) => {
      const newWebsites = state.websites.map((site) =>
        site.id === id ? { ...site, clickCount: site.clickCount + 1 } : site
      )
      saveWebsitesToFile(newWebsites)
      fetch(`/api/websites/${id}/click`, {
        method: 'POST',
        credentials: 'include',
      }).catch(() => {})
      return { websites: newWebsites }
    }),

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

      saveWebsitesToFile(reordered)
      return { websites: reordered }
    }),
}))
