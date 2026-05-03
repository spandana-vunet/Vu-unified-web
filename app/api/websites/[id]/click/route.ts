import { useWebsiteStore } from '@/lib/store/websiteStore'
import type { NextRequest } from 'next/server'
import fs from 'fs'
import path from 'path'

const websitesPath = path.join(process.cwd(), 'lib/data/websites.json')

function saveWebsitesToFile(websites: any[]) {
  try {
    fs.writeFileSync(websitesPath, JSON.stringify(websites, null, 2))
  } catch (err) {
    console.error('Error saving websites to file:', err)
  }
}

function loadWebsitesFromFile() {
  try {
    const data = fs.readFileSync(websitesPath, 'utf-8')
    return JSON.parse(data)
  } catch (err) {
    console.error('Error loading websites from file:', err)
    return []
  }
}

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  
  if (!id) {
    return new Response(JSON.stringify({ error: 'ID required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const websites = loadWebsitesFromFile()
  const updatedWebsites = websites.map((site: any) =>
    site.id === id ? { ...site, clickCount: site.clickCount + 1 } : site
  )
  saveWebsitesToFile(updatedWebsites)

  useWebsiteStore.getState().incrementClick(id)

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
  })
}
