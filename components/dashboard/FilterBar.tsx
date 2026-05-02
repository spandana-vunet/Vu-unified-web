'use client'

import { Button } from '@/components/ui/button'
import { CATEGORIES } from '@/lib/data/websites'
import { useWebsiteStore } from '@/lib/store/websiteStore'

export function FilterBar() {
  const selectedCategory = useWebsiteStore((state) => state.selectedCategory)
  const setCategory = useWebsiteStore((state) => state.setCategory)

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      {CATEGORIES.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? 'default' : 'outline'}
          size="sm"
          onClick={() => setCategory(category)}
          className="whitespace-nowrap"
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
