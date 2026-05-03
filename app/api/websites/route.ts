import { useWebsiteStore } from '@/lib/store/websiteStore'
import { v4 as uuidv4 } from 'uuid'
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

export async function GET(request: NextRequest) {
  const websites = loadWebsitesFromFile()
  return new Response(JSON.stringify(websites), {
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const websites = loadWebsitesFromFile()
  const newWebsite = {
    id: uuidv4(),
    clickCount: 0,
    orderIndex: websites.length,
    ...body,
  }
  websites.push(newWebsite)
  saveWebsitesToFile(websites)

  useWebsiteStore.getState().addWebsite({
    name: newWebsite.name,
    url: newWebsite.url,
    category: newWebsite.category,
    logoUrl: newWebsite.logoUrl,
  })

  return new Response(JSON.stringify(newWebsite), {
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function PUT(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  
  if (!id) {
    return new Response(JSON.stringify({ error: 'ID required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const body = await request.json()
  const websites = loadWebsitesFromFile()
  const updatedWebsites = websites.map((site: any) =>
    site.id === id ? { ...site, ...body } : site
  )
  saveWebsitesToFile(updatedWebsites)

  useWebsiteStore.getState().updateWebsite(id, body)

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  
  if (!id) {
    return new Response(JSON.stringify({ error: 'ID required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  const websites = loadWebsitesFromFile()
  const updatedWebsites = websites.filter((site: any) => site.id !== id)
  saveWebsitesToFile(updatedWebsites)

  useWebsiteStore.getState().removeWebsite(id)

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
  })
}
