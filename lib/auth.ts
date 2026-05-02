import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      authorization: {
        params: {
          prompt: 'select_account',
        },
      },
    }),
  ],
  callbacks: {
    async signIn({ profile }: any) {
      if (profile?.email) {
        return profile.email.endsWith('@vunetsystems.com')
      }
      return false
    },
    async jwt({ token, profile }: any) {
      if (profile) {
        token.name = profile.name
        token.email = profile.email
        token.image = profile.image || profile.picture
      }
      return token
    },
    async session({ session, token }: any) {
      if (token) {
        session.user.name = token.name
        session.user.email = token.email
        session.user.image = token.image
      }
      return session
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
})

declare module 'next-auth' {
  interface Session {
    user: {
      name?: string | null
      email?: string | null
      image?: string | null
    }
  }
}
