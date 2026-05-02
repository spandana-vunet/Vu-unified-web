'use client'

import { SessionProvider } from 'next-auth/react'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>
}

export function useAuth() {
  // @ts-ignore - next-auth/react has different export in different versions
  const { data, status } = require('next-auth/react').useSession ? require('next-auth/react').useSession() : { data: undefined, status: 'loading' }
  return { data: data, status }
}
