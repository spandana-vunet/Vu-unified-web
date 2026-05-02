'use client'

import { useWebsiteStore } from '@/lib/store/websiteStore'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'

export function SortDropdown() {
  const sortMode = useWebsiteStore((state) => state.sortMode)
  const setSortMode = useWebsiteStore((state) => state.setSortMode)

  const getSortLabel = (mode: string) => {
    switch (mode) {
      case 'clicks':
        return 'Most Clicked'
      case 'alpha':
        return 'A–Z'
      case 'custom':
        return 'Custom Order'
      default:
        return 'Custom Order'
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <span className="text-sm">{getSortLabel(sortMode)}</span>
          <ChevronDown className="w-4 h-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem onClick={() => setSortMode('clicks')}>
          Most Clicked
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setSortMode('alpha')}>
          A–Z
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setSortMode('custom')}>
          Custom Order
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
