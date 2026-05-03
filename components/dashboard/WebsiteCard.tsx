'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Pencil, Trash2, ExternalLink, GripVertical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useWebsiteStore } from '@/lib/store/websiteStore'
import { useRouter } from 'next/navigation'
import { cn } from '@/lib/utils'
import { DeleteDialog } from './DeleteDialog'
import { AddEditModal } from './AddEditModal'

const CATEGORY_COLORS = {
  Dev: { bg: 'bg-blue-50 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300' },
  Monitoring: { bg: 'bg-amber-50 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300' },
  Tools: { bg: 'bg-violet-50 dark:bg-violet-900/30', text: 'text-violet-700 dark:text-violet-300' },
  Infrastructure: { bg: 'bg-green-50 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-300' },
  Communication: { bg: 'bg-cyan-50 dark:bg-cyan-900/30', text: 'text-cyan-700 dark:text-cyan-300' },
  Productivity: { bg: 'bg-pink-50 dark:bg-pink-900/30', text: 'text-pink-700 dark:text-pink-300' },
  Design: { bg: 'bg-orange-50 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-300' },
  'CI/CD': { bg: 'bg-red-50 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300' },
} as const

type WebsiteCardProps = {
  website: any
  isAdmin: boolean
  sortMode: 'clicks' | 'alpha' | 'custom'
}

export function WebsiteCard({ website, isAdmin, sortMode }: WebsiteCardProps) {
  const [imageError, setImageError] = useState(false)
  const theme = useTheme()
  const router = useRouter()
  const { removeWebsite, updateWebsite } = useWebsiteStore()
  const categoryColors = CATEGORY_COLORS[website.category as keyof typeof CATEGORY_COLORS] || CATEGORY_COLORS.Dev

  const [isDeleteOpen, setIsDeleteOpen] = useState(false)
  const [isEditOpen, setIsEditOpen] = useState(false)

  const confirmDelete = () => {
    removeWebsite(website.id)
    setIsDeleteOpen(false)
  }

  const showDragHandle = isAdmin && sortMode === 'custom'

  return (
    <div
      className={cn(
        'group relative bg-card rounded-xl border border-border p-4 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/50',
        showDragHandle && 'cursor-move'
      )}
    >
      {showDragHandle && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <GripVertical className="w-4 h-4 text-muted-foreground" />
        </div>
      )}

      <Link
        href={website.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1"
        onClick={() => {
          fetch(`/api/websites/${website.id}/click`, {
            method: 'POST',
            credentials: 'include',
          }).catch(() => {})
        }}
      >
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center overflow-hidden border border-border">
            {!imageError ? (
              <img
                src={website.logoUrl}
                alt={website.name}
                className="w-full h-full object-contain bg-white"
                onError={() => setImageError(true)}
              />
            ) : (
              <span className="text-lg font-semibold text-muted-foreground">
                {website.name.charAt(0).toUpperCase()}
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm text-foreground truncate">{website.name}</h3>
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {new URL(website.url).hostname}
            </p>
          </div>
        </div>
      </Link>

      <div className="mt-3 flex items-center justify-between">
        <Badge variant="secondary" className={cn(categoryColors.bg, categoryColors.text, 'text-[10px] font-semibold')}>
          {website.category}
        </Badge>
        
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-muted-foreground">
            {website.clickCount} clicks
          </span>
        </div>
      </div>

      {isAdmin && (
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-[60]">
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 hover:bg-accent"
            onClick={() => setIsEditOpen(true)}
          >
            <Pencil className="w-3 h-3" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 hover:bg-destructive hover:text-destructive-foreground"
            onClick={() => setIsDeleteOpen(true)}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </div>
      )}

      <AddEditModal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        editingWebsite={website}
      />

      <DeleteDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        websiteName={website.name}
        onConfirm={confirmDelete}
      />
    </div>
  )
}
