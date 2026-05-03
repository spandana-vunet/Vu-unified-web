import { auth } from '@/lib/auth'
import { useWebsiteStore } from '@/lib/store/websiteStore'
import type { NextRequest } from 'next/server'
import fs from 'fs'
import path from 'path'

const websitesPath = path.join(process.cwd(), 'lib/data/websites.json')

function saveWebsitesToFile(websites: any[]) {
  fs.writeFileSync(websitesPath, JSON.stringify(websites, null, 2))
}

function loadWebsitesFromFile() {
  const data = fs.readFileSync(websitesPath, 'utf-8')
  return JSON.parse(data)
}

export async function POST(request: NextRequest) {
  const session = await auth()
  
  if (!session?.user?.email) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  
  if (!id) {
    return new Response(JSON.stringify({ error: 'ID required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  // Update in file
  const websites = loadWebsitesFromFile()
  const updatedWebsites = websites.map((site: any) =>
    site.id === id ? { ...site, clickCount: site.clickCount + 1 } : site
  )
  saveWebsitesToFile(updatedWebsites)

  // Also update Zustand store
  useWebsiteStore.getState().incrementClick(id)

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
  })
}
