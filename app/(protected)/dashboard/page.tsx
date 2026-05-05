'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { auth } from '@/lib/auth'
import { Header } from '@/components/dashboard/Header'
import { QuickAccess } from '@/components/dashboard/QuickAccess'
import { FilterBar } from '@/components/dashboard/FilterBar'
import { SortDropdown } from '@/components/dashboard/SortDropdown'
import { WebsiteGrid } from '@/components/dashboard/WebsiteGrid'
import { AddEditModal } from '@/components/dashboard/AddEditModal'
import { DeleteDialog } from '@/components/dashboard/DeleteDialog'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { useWebsiteStore } from '@/lib/store/websiteStore'
import { CATEGORIES } from '@/lib/data/websites'

export default function DashboardPage() {
  const router = useRouter()
  const [isMounted, setIsMounted] = useState(false)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [selectedWebsite, setSelectedWebsite] = useState<any>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [userData, setUserData] = useState<any>(null)

  const { websites, loaded, loadWebsites } = useWebsiteStore()

  useEffect(() => {
    setIsMounted(true)
    // Check auth - redirect to login if not authenticated
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/session', { cache: 'no-store' })
        const data = await res.json()
        if (!data?.user?.email?.endsWith('@vunetsystems.com')) {
          router.push('/login')
        } else {
          // Set session data for Header component
          ;(window as any).__NEXTAUTH_SESSION = data
          setUserData({
            name: data.user.name,
            email: data.user.email,
            image: data.user.image,
          })
          // Set admin status
          const adminEmails = process.env.NEXT_PUBLIC_ADMIN_EMAILS?.split(',') || []
          const isAdminUser = adminEmails.includes(data.user.email.trim())
          setIsAdmin(isAdminUser)
        }
      } catch (e) {
        router.push('/login')
      }
    }
    checkAuth()
  }, [router])

  // On client, load websites from API
  useEffect(() => {
    if (isMounted && !loaded) {
      loadWebsites()
    }
  }, [isMounted, loaded, loadWebsites])

  const handleEdit = (website: any) => {
    setSelectedWebsite(website)
    setIsAddModalOpen(true)
  }

  const handleDelete = (website: any) => {
    setSelectedWebsite(website)
    setIsDeleteModalOpen(true)
  }

  const confirmDelete = () => {
    if (selectedWebsite) {
      useWebsiteStore.getState().removeWebsite(selectedWebsite.id)
      setIsDeleteModalOpen(false)
      setSelectedWebsite(null)
    }
  }

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="max-w-6xl mx-auto px-4 py-6">
          <div className="space-y-6">
            <div className="h-10 bg-muted rounded-lg animate-pulse w-1/4" />
            <div className="h-8 bg-muted rounded-lg animate-pulse w-full" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-32 bg-muted rounded-lg animate-pulse" />
              ))}
            </div>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              {websites.length} {websites.length === 1 ? 'website' : 'websites'}
            </p>
          </div>
          {isAdmin && (
            <Button onClick={() => setIsAddModalOpen(true)} className="gap-2">
              <Plus className="w-4 h-4" />
              Add Website
            </Button>
          )}
        </div>

        <QuickAccess />
        <FilterBar />

        <div className="flex items-center justify-between mt-6 mb-4">
          <span className="text-sm text-muted-foreground">
            Showing {websites.length} {websites.length === 1 ? 'website' : 'websites'}
          </span>
          <SortDropdown />
        </div>

        <WebsiteGrid isAdmin={isAdmin} />

        <AddEditModal
          isOpen={isAddModalOpen}
          onClose={() => {
            setIsAddModalOpen(false)
            setSelectedWebsite(null)
          }}
          editingWebsite={selectedWebsite}
        />

        <DeleteDialog
          isOpen={isDeleteModalOpen}
          onClose={() => {
            setIsDeleteModalOpen(false)
            setSelectedWebsite(null)
          }}
          websiteName={selectedWebsite?.name || ''}
          onConfirm={confirmDelete}
        />
      </main>
    </div>
  )
}
