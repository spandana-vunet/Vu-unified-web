'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import Link from 'next/link'
import { GripVertical, Pencil, Trash2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useWebsiteStore } from '@/lib/store/websiteStore'
import { useState } from 'react'
import { AddEditModal } from './AddEditModal'
import { DeleteDialog } from './DeleteDialog'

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

type SortableWebsiteCardProps = {
  website: any
  isAdmin: boolean
  sortMode: 'clicks' | 'alpha' | 'custom'
}

export function SortableWebsiteCard({ website, isAdmin, sortMode }: SortableWebsiteCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: website.id,
  })
  const { removeWebsite } = useWebsiteStore()

  const [isEditOpen, setIsEditOpen] = useState(false)
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const categoryColors = CATEGORY_COLORS[website.category as keyof typeof CATEGORY_COLORS] || CATEGORY_COLORS.Dev

  const confirmDelete = () => {
    removeWebsite(website.id)
    setIsDeleteOpen(false)
  }

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        className="group relative bg-card rounded-xl border border-border p-4 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/50"
      >
        <div className="flex items-start gap-3">
          <Link
            href={website.url}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex-1"
            onClick={(e) => {
              if (isDragging) e.preventDefault()
              else {
                fetch(`/api/websites/${website.id}/click`, {
                  method: 'POST',
                  credentials: 'include',
                }).catch(() => {})
              }
            }}
          >
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center overflow-hidden border border-border">
                <img
                  src={website.logoUrl}
                  alt={website.name}
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm text-foreground truncate">{website.name}</h3>
                <p className="text-xs text-muted-foreground truncate mt-0.5">
                  {new URL(website.url).hostname}
                </p>
              </div>
            </div>
          </Link>

          {isAdmin && sortMode === 'custom' && (
            <div
              {...attributes}
              {...listeners}
              className="absolute top-2 right-2 cursor-grab active:cursor-grabbing z-10 rounded p-0.5 hover:bg-muted"
              onClick={(e) => e.stopPropagation()}
            >
              <GripVertical className="w-4 h-4 text-muted-foreground" />
            </div>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <Badge variant="secondary" className={`${categoryColors.bg} ${categoryColors.text} text-[10px] font-semibold`}>
            {website.category}
          </Badge>
          <span className="text-[10px] text-muted-foreground">{website.clickCount} clicks</span>
        </div>

        {isAdmin && (
          <div className={`absolute top-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-[60] ${sortMode === 'custom' ? 'right-8' : 'right-2'}`}>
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
      </div>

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
    </>
  )
}
