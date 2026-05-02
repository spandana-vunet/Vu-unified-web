import { auth } from '@/lib/auth'
import { useWebsiteStore } from '@/lib/store/websiteStore'
import type { NextRequest } from 'next/server'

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

  useWebsiteStore.getState().incrementClick(id)

  return new Response(JSON.stringify({ success: true }), {
    headers: { 'Content-Type': 'application/json' },
  })
}
