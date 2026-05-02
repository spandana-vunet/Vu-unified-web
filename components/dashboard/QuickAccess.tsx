'use client'

import Link from 'next/link'
import { useWebsiteStore } from '@/lib/store/websiteStore'

export function QuickAccess() {
  const websites = useWebsiteStore((state) => state.websites)

  const topWebsites = [...websites]
    .sort((a, b) => b.clickCount - a.clickCount)
    .slice(0, 5)
    .filter((site) => site.clickCount > 0)

  if (topWebsites.length === 0) {
    return null
  }

  return (
    <div className="mb-6">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Most Used</p>
      <div className="flex flex-wrap gap-2">
        {topWebsites.map((site) => (
          <Link
            key={site.id}
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border hover:border-primary/50 transition-colors text-sm group"
            onClick={() => {
              fetch(`/api/websites/${site.id}/click`, {
                method: 'POST',
                credentials: 'include',
              })
            }}
          >
            <img
              src={site.logoUrl}
              alt={site.name}
              className="w-4 h-4 rounded-full"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
            <span className="font-medium">{site.name}</span>
            <span className="text-xs text-muted-foreground group-hover:text-muted-foreground/80">
              {site.clickCount}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
