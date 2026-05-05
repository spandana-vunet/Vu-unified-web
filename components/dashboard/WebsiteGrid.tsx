'use client'

import { useMemo } from 'react'
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import { restrictToVerticalAxis, restrictToWindowEdges } from '@dnd-kit/modifiers'
import Fuse from 'fuse.js'
import { useWebsiteStore } from '@/lib/store/websiteStore'
import { WebsiteCard } from './WebsiteCard'
import { SortableWebsiteCard } from './SortableWebsiteCard'
import { EmptyState } from './EmptyState'

export function WebsiteGrid({ isAdmin = true }: { isAdmin?: boolean }) {
  const {
    websites,
    searchQuery,
    selectedCategory,
    sortMode,
    reorder,
  } = useWebsiteStore()

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const filteredWebsites = useMemo(() => {
    let result = [...websites]

    // Filter by category
    if (selectedCategory !== 'All') {
      result = result.filter((site) => site.category === selectedCategory)
    }

    // Filter by search
    if (searchQuery.trim()) {
      const fuse = new Fuse(result, {
        keys: ['name', 'category', 'url'],
        threshold: 0.3,
      })
      result = fuse.search(searchQuery).map((r) => r.item)
    }

    // Sort
    if (sortMode === 'clicks') {
      result.sort((a, b) => b.clickCount - a.clickCount)
    } else if (sortMode === 'alpha') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    } else {
      // custom - already sorted by orderIndex from the store
      result.sort((a, b) => a.orderIndex - b.orderIndex)
    }

    return result
  }, [websites, selectedCategory, searchQuery, sortMode])

  const handleDragEnd = (event: any) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      reorder(active.id, over.id)
    }
  }

  if (filteredWebsites.length === 0) {
    return <EmptyState />
  }

  if (sortMode === 'custom') {
    return (
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis, restrictToWindowEdges]}
      >
        <SortableContext items={filteredWebsites.map((s: any) => s.id)} strategy={verticalListSortingStrategy}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredWebsites.map((website: any, index: number) => (
              <SortableWebsiteCard
                key={website.id}
                website={website}
                isAdmin={isAdmin}
                sortMode={sortMode}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {filteredWebsites.map((website: any, index: number) => (
        <SortableWebsiteCard
          key={website.id}
          website={website}
          isAdmin={isAdmin}
          sortMode={sortMode}
        />
      ))}
    </div>
  )
}
