# Company Website Hub — Product Requirements Document
**Project:** unifying-web  
**Version:** 1.0  
**Domain:** vunetsystems.com  
**Status:** Ready for Development

---

## 1. PROJECT SUMMARY

Build an internal web application called **"Company Website Hub"** — a centralized dashboard where Vunet Systems employees can log in and access all company tools and websites from one place.

The app is already partially built. Google OAuth authentication is working. The dashboard exists but is a skeleton. This PRD describes the complete finished product that needs to be built on top of what exists.

Do NOT recreate authentication. Only build on top of it.

---

## 2. WHAT THE APP DOES

- Employees log in with their Google account
- Only `@vunetsystems.com` email addresses are allowed in
- After login, they see a grid of all company websites as clickable cards
- Clicking a card opens that website in a new browser tab
- Users can search, filter by category, and sort the websites
- The most-clicked websites appear at the top in a "Quick Access" strip
- Admins can add, edit, and delete websites from the dashboard
- Admins can drag and drop cards to reorder them
- The app supports dark and light mode

---

## 3. TECH STACK

Use exactly this stack. Do not change it.

| Layer | Technology |
|---|---|
| Framework | Next.js 14 with App Router and TypeScript |
| Styling | Tailwind CSS + shadcn/ui |
| Authentication | NextAuth.js with Google Provider (already configured) |
| State Management | Zustand |
| Drag and Drop | @dnd-kit/core and @dnd-kit/sortable |
| Search | Fuse.js |
| Dark Mode | next-themes |
| Notifications | Sonner (toast messages) |
| Forms | react-hook-form + zod |
| Data Storage | A local TypeScript file — NO database |

---

## 4. DATA STORAGE

There is no database. All website data lives in a single TypeScript file at:

```
lib/data/websites.ts
```

This file exports a typed array of website objects. It is the single source of truth for the default list of websites.

At runtime, Zustand loads this data into memory. Any changes made by admins (add, edit, delete, reorder) exist only in the Zustand store for that session. When the page refreshes, the data resets to the default list in the file.

This is intentional. The app is an internal tool used within a session, and simplicity is preferred over persistence for now.

### Website Object Shape

Each website has these fields:

- `id` — unique string identifier
- `name` — display name, e.g. "GitHub"
- `url` — full URL including https://
- `category` — one of the predefined categories
- `logoUrl` — favicon URL using Google's favicon service
- `clickCount` — starts at 0, incremented each time the card is clicked
- `orderIndex` — number used to sort cards in custom order mode

### Default Logo URL Pattern

For every website, auto-generate the logo using:
```
https://www.google.com/s2/favicons?domain=DOMAIN&sz=64
```
For example, GitHub's logo URL is:
```
https://www.google.com/s2/favicons?domain=github.com&sz=64
```

### Pre-loaded Websites (20 total)

Seed the file with these 20 websites:

| Name | URL | Category |
|---|---|---|
| GitHub | https://github.com | Dev |
| GitLab | https://gitlab.com | Dev |
| Jira | https://atlassian.com/software/jira | Tools |
| Confluence | https://confluence.atlassian.com | Tools |
| Grafana | https://grafana.com | Monitoring |
| Datadog | https://datadoghq.com | Monitoring |
| PagerDuty | https://pagerduty.com | Monitoring |
| Sentry | https://sentry.io | Monitoring |
| Slack | https://slack.com | Communication |
| Notion | https://notion.so | Productivity |
| Linear | https://linear.app | Tools |
| Figma | https://figma.com | Design |
| Vercel | https://vercel.com | Dev |
| AWS Console | https://console.aws.amazon.com | Infrastructure |
| GCP Console | https://console.cloud.google.com | Infrastructure |
| Postman | https://postman.com | Dev |
| Swagger | https://swagger.io | Dev |
| Kibana | https://elastic.co/kibana | Monitoring |
| Jenkins | https://jenkins.io | CI/CD |
| Terraform | https://terraform.io | Infrastructure |

---

## 5. AUTHENTICATION RULES

Google OAuth is already set up. Only add the following rules on top of it.

### Domain Restriction
After a user signs in with Google, check their email. If the email does not end with `@vunetsystems.com`, reject the login and send them back to the login page with an error.

On the login page, if an `error=AccessDenied` parameter appears in the URL, show this message clearly:
> "Access restricted. Only @vunetsystems.com accounts are allowed."

### What to Store from the User Session
- Name
- Email address
- Profile photo URL (from Google)

---

## 6. ADMIN SYSTEM

### Who is an Admin
Admin emails are stored in a `.env.local` environment variable:
```
NEXT_PUBLIC_ADMIN_EMAILS=admin1@vunetsystems.com,admin2@vunetsystems.com
```

A helper function `isAdmin(email)` reads this variable, splits by comma, and returns true if the email matches.

### What Admins Can Do That Regular Users Cannot
- Add a new website
- Edit an existing website
- Delete a website
- Drag and drop to reorder cards
- See the edit and delete buttons on cards

### What Regular Users Can Do
- View all websites
- Search and filter
- Click to open websites
- Sort by most clicked or alphabetically
- Toggle dark/light mode

---

## 7. FOLDER STRUCTURE

Create this exact folder structure:

```
app/
  (auth)/
    login/
      page.tsx
  (protected)/
    dashboard/
      page.tsx
  api/
    websites/
      route.ts
      [id]/
        route.ts
        click/
          route.ts

components/
  dashboard/
    Header.tsx
    FilterBar.tsx
    SortDropdown.tsx
    QuickAccess.tsx
    WebsiteGrid.tsx
    WebsiteCard.tsx
    SortableWebsiteCard.tsx
    AddEditModal.tsx
    DeleteDialog.tsx

lib/
  data/
    websites.ts
  store/
    websiteStore.ts
  auth/
    isAdmin.ts
```

---

## 8. ZUSTAND STORE

The Zustand store lives at `lib/store/websiteStore.ts` and manages all website data in memory.

### State it holds
- `websites` — the full array of website objects, initialized from `lib/data/websites.ts`
- `searchQuery` — the current text typed in the search bar
- `selectedCategory` — which category filter is active, defaults to "All"
- `sortMode` — one of: `clicks`, `alpha`, `custom`

### Actions it exposes
- `setSearch(query)` — update the search query
- `setCategory(category)` — update the active category filter
- `setSortMode(mode)` — change how cards are sorted
- `addWebsite(site)` — add a new website to the list
- `updateWebsite(id, changes)` — update fields on an existing website
- `removeWebsite(id)` — delete a website by id
- `incrementClick(id)` — add 1 to a website's clickCount
- `reorder(activeId, overId)` — swap the orderIndex of two websites after drag and drop

### Derived Data (compute, do not store)
The filtered and sorted list of websites should be computed on the fly from `websites`, `searchQuery`, `selectedCategory`, and `sortMode` using a Zustand selector — do not store a separate `filteredWebsites` array.

---

## 9. PAGES

### Login Page — `/login`

A full-screen centered layout. Contains:
- Company logo or icon at the top
- App name "Internal Tools" or "Company Website Hub"
- A single "Sign in with Google" button using shadcn Button component
- Error message area — only visible when the URL contains `error=AccessDenied`
- Subtle animated background using CSS only (no animation libraries)
- Fully dark-mode aware

### Dashboard Page — `/dashboard`

This is the main page. It is protected — unauthenticated users are redirected to login.

The page is made up of these sections from top to bottom:

**Header (sticky, blurred background)**
- Left side: app logo/icon + "Internal Tools" text
- Center: search input that filters cards in real time
- Right side: dark/light mode toggle button, user avatar, user name, logout button

**Quick Access Strip**
- A horizontal row of small chips showing the top 5 most-clicked websites
- Label above it: "Most Used"
- Only visible after at least one website has been clicked
- Each chip shows the site's favicon and name
- Clicking a chip opens the URL in a new tab and increments the click count

**Filter Pills**
- A horizontally scrollable row of category pills
- Pills: All, Dev, Monitoring, Tools, Infrastructure, Communication, Productivity, Design, CI/CD
- The active pill is visually distinct (filled background)
- Clicking a pill filters the grid to show only that category

**Sort and Admin Row**
- Left side: a dropdown to choose sort mode — "Most Clicked", "A–Z", "Custom Order"
- Right side (admin only): an "+ Add Website" button that opens the Add/Edit modal

**Website Grid**
- Responsive grid: 2 columns on mobile, 3 on tablet, 4–5 on desktop
- Shows the filtered and sorted list of websites
- Empty state: a centered message "No websites found" with a search icon when no results match
- Loading state: skeleton cards while data initializes

---

## 10. WEBSITE CARD

Each card in the grid shows:
- The website's favicon/logo (48×48px), with a fallback colored circle showing the first letter of the name if the image fails to load
- The website's name in bold
- The website's URL in small muted text (truncated)
- A colored category badge

### Card Behavior
- Clicking anywhere on the card opens the URL in a new browser tab
- Clicking also increments that website's `clickCount` in the Zustand store
- On hover: the card lifts slightly (translateY -2px) and a blue border glow appears
- On hover (admin only): an edit icon (pencil) and delete icon (trash) appear in the top-right corner
- On hover (admin only, custom sort mode only): a drag handle icon (6-dot grid) appears

---

## 11. ADD / EDIT WEBSITE MODAL

Triggered by the "+ Add Website" button (admin only) or the edit icon on a card.

The modal contains a form with these fields:

| Field | Type | Rules |
|---|---|---|
| Name | Text input | Required |
| URL | Text input | Required, must start with https:// |
| Category | Select dropdown | Required, options are the predefined categories |
| Logo URL | Text input | Auto-populated from the URL field using the favicon pattern. User can override manually. |

A live preview card is shown inside the modal — it updates in real time as the user types, showing exactly how the card will look in the grid.

On submit, the form is validated with zod. If valid, the website is added or updated in the Zustand store, a success toast is shown, and the modal closes.

On cancel or clicking outside, the modal closes without saving.

---

## 12. DELETE CONFIRMATION

When an admin clicks the trash icon on a card, a confirmation dialog appears (using shadcn AlertDialog).

It shows:
> "Are you sure you want to remove [website name]?"

Two buttons: Cancel and Remove. Clicking Remove calls `removeWebsite(id)` in the Zustand store and shows a toast "Website removed".

---

## 13. DRAG AND DROP

Drag and drop is only available to admins and only when the sort mode is set to "Custom Order".

Implementation uses `@dnd-kit/core` and `@dnd-kit/sortable`. The grid is wrapped in a `DndContext` and `SortableContext`. Each card is a `SortableWebsiteCard` component.

When a drag ends, `reorder(activeId, overId)` is called in the Zustand store, which swaps the `orderIndex` values of the two affected cards.

The drag handle icon (visible on card hover in custom order mode) is the only draggable trigger — the rest of the card remains clickable.

---

## 14. SEARCH

Search is client-side, using Fuse.js for fuzzy matching.

The search runs against these fields of each website:
- name
- category
- url

The search updates in real time as the user types in the header search bar. It is combined with the active category filter — both are applied at the same time.

---

## 15. DARK AND LIGHT MODE

Use `next-themes` for theme management.

Wrap the root layout in a `ThemeProvider` with `attribute="class"` and `defaultTheme="system"`.

The toggle button in the header switches between dark and light. It shows a sun icon in dark mode and a moon icon in light mode, using Lucide React icons.

All components must use Tailwind's `dark:` variant classes so they respond correctly to the theme.

---

## 16. DESIGN SYSTEM

### Color Palette

| Token | Light Value | Dark Value |
|---|---|---|
| Page background | #F8FAFC | #080C14 |
| Card background | #FFFFFF | #0F1623 |
| Card border | #E2E8F0 | #1A2333 |
| Card hover border | #3B82F6 | #3B82F6 |
| Primary accent | #3B82F6 | #3B82F6 |
| Text primary | #0D1117 | #F0F4FF |
| Text secondary | #475569 | #8899AA |
| Text muted | #94A3B8 | #3D5068 |

### Category Badge Colors

| Category | Background | Text |
|---|---|---|
| Dev | #DBEAFE / #0D1F3C | #1D4ED8 / #60A5FA |
| Monitoring | #FEF3C7 / #1C1400 | #D97706 / #FBBF24 |
| Tools | #EDE9FE / #150D2E | #7C3AED / #A78BFA |
| Infrastructure | #DCFCE7 / #041F0F | #16A34A / #4ADE80 |
| Communication | #CCFBF1 / #041E1E | #0D9488 / #2DD4BF |
| Productivity | #FCE7F3 / #1E0A1E | #DB2777 / #F472B6 |
| Design | #FFEDD5 / #1E0D0A | #EA580C / #FB923C |
| CI/CD | #FED7AA / #1C0A00 | #C2410C / #FB923C |

### Typography
- Font: Inter (already loaded in Next.js)
- Page heading: 32px, weight 600, letter-spacing -0.03em
- Section labels: 11px, weight 500, all caps, letter-spacing 0.1em
- Card title: 14px, weight 500
- Card URL: 11px, weight 400
- Badge text: 10px, weight 600

### Animations
- Cards fade up on page load with a staggered delay (40ms per card) using a `fadeUp` keyframe animation
- Card hover: lifts 2px and gains a blue glow — 200ms ease transition
- Filter pills: color and background transition on click — 150ms ease
- Search input: glows blue on focus
- Add button: glows blue on hover
- All transitions: 150–200ms ease, no heavy libraries

### Add to globals.css
```css
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: #1A2333; border-radius: 2px; }
```

---

## 17. ENVIRONMENT VARIABLES

Add these to `.env.local`:

```
NEXT_PUBLIC_ADMIN_EMAILS=your@vunetsystems.com
```

The following should already exist from the Google OAuth setup. Do not recreate them:
```
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3001
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
```

---

## 18. PACKAGES TO INSTALL

Run this before generating any code:

```
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities zustand react-hook-form @hookform/resolvers zod next-themes sonner fuse.js
```

---

## 19. API ROUTES

Even though there is no database, API routes are used as a clean separation layer between the frontend and data operations.

| Method | Route | Purpose | Auth Required |
|---|---|---|---|
| GET | /api/websites | Return all websites from the data file | Any logged-in user |
| POST | /api/websites | Add a new website | Admin only |
| PUT | /api/websites/[id] | Update a website | Admin only |
| DELETE | /api/websites/[id] | Delete a website | Admin only |
| POST | /api/websites/[id]/click | Increment click count | Any logged-in user |

All routes must check that the user is authenticated. Admin routes must additionally verify the user is an admin using `isAdmin(email)`. Return 401 if not authenticated, 403 if not admin.

---

## 20. WHAT NOT TO TOUCH

Do not modify or recreate any of these:

- The NextAuth configuration file (`auth.ts` or `route.ts` under `app/api/auth/`)
- The middleware file (`middleware.ts`) if it already exists
- The existing Google OAuth credentials or environment variables
- The Next.js config file (`next.config.ts`)
- The app runs on **port 3001** — do not change this

---

## 21. BUILD ORDER

Generate the project in this exact order. Do not skip steps or jump ahead.

1. Install all npm packages listed in section 18
2. Create `lib/data/websites.ts` with the 20 pre-loaded websites
3. Create `lib/auth/isAdmin.ts` helper function
4. Create `lib/store/websiteStore.ts` Zustand store
5. Add domain restriction callback to the existing NextAuth config
6. Update `app/layout.tsx` to add ThemeProvider and Toaster
7. Update the login page to show the domain error message
8. Create all API routes
9. Create `components/dashboard/Header.tsx`
10. Create `components/dashboard/FilterBar.tsx`
11. Create `components/dashboard/QuickAccess.tsx`
12. Create `components/dashboard/WebsiteCard.tsx`
13. Create `components/dashboard/SortableWebsiteCard.tsx`
14. Create `components/dashboard/WebsiteGrid.tsx`
15. Create `components/dashboard/AddEditModal.tsx`
16. Create `components/dashboard/DeleteDialog.tsx`
17. Create `components/dashboard/SortDropdown.tsx`
18. Replace `app/(protected)/dashboard/page.tsx` with the full dashboard layout
19. Add the `fadeUp` animation and custom scrollbar to `globals.css`

---

## 22. ACCEPTANCE CRITERIA

The project is complete when all of the following are true:

- A non-vunetsystems.com Google account cannot log in and sees the error message
- A valid user logs in and lands on the dashboard
- All 20 websites appear as cards in the grid
- Clicking any card opens the correct URL in a new tab
- The click count increments and the Quick Access strip updates
- Search filters cards in real time by name, category, and URL
- Category filter pills work and combine with search
- Sort by Most Clicked, A–Z, and Custom Order all work correctly
- Dark mode and light mode toggle correctly and persist across navigation
- Admin user sees the "+ Add Website" button; regular user does not
- Admin can add a new website and it appears in the grid immediately
- Admin can edit an existing website and changes appear immediately
- Admin can delete a website with confirmation and it disappears immediately
- Admin can drag cards to reorder in Custom Order mode
- Non-admin users cannot see edit/delete buttons or drag handles
- All cards animate in with the staggered fade-up on page load
- The app is responsive across mobile, tablet, and desktop screen sizes
