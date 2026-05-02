# Company Website Hub

Internal tools dashboard for Vunet Systems employees.

## Features

- Google OAuth authentication (restricted to @vunetsystems.com)
- Dashboard with all company websites
- Search, filter, and sort functionality
- Quick access to most-clicked websites
- Admin panel to add/edit/delete websites
- Drag and drop reordering (custom sort mode)
- Dark/light mode support

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS + shadcn/ui
- NextAuth.js (Google OAuth)
- Zustand (state management)
- DnD Kit (drag and drop)
- Fuse.js (fuzzy search)
- Radix UI components

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Configure environment variables in \`.env.local\`:
   \`\`\`env
   GOOGLE_CLIENT_ID=your_client_id
   GOOGLE_CLIENT_SECRET=your_client_secret
   NEXTAUTH_SECRET=your_secret
   NEXTAUTH_URL=http://localhost:3001
   NEXT_PUBLIC_ADMIN_EMAILS=admin@vunetsystems.com
   \`\`\`

3. Run development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open http://localhost:3001

## Project Structure

\`\`\`
app/                         # Next.js app directory
  (auth)/
    login/                   # Login page
  (protected)/
    dashboard/               # Dashboard page
  api/
    auth/[...nextauth]/      # NextAuth API route
    websites/                # Websites API routes
      [id]/
        click/               # Click tracking endpoint
components/
  dashboard/                 # Dashboard components
  ui/                        # Reusable UI components
lib/
  auth.ts                    # Auth configuration
  auth/isAdmin.ts            # Admin check helper
  data/websites.ts           # Default website data
  store/websiteStore.ts      # Zustand store
\`\`\`

## License

MIT
