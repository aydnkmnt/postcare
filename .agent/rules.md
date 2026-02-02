# Postcare Project Rules

## Project Understanding

**Postcare** is a SaaS platform for aesthetic clinics to send professional post-care instructions to patients. The goal is to eliminate WhatsApp chaos and provide a clean, professional patient experience.

### Core Features
- Clinics create patient instruction links in 30 seconds
- Patients receive beautiful, mobile-first aftercare pages
- Clinics can track views and manage templates
- Admin panel for platform management

### Target Users
- **Clinics**: Aesthetic/cosmetic clinics (botox, fillers, rhinoplasty, etc.)
- **Patients**: Receive aftercare instructions via unique links

---

## Tech Stack (ALWAYS CHECK VERSIONS)

| Package | Version | Notes |
|---------|---------|-------|
| Next.js | 16.1.x | App Router ONLY, no Pages Router |
| React | 19.x | Use React 19 patterns |
| TypeScript | 5.x | Strict typing |
| Tailwind CSS | 4.x | CSS-first config (not tailwind.config.js) |
| Supabase | 2.93.x | @supabase/ssr for SSR |
| Radix UI | Latest | Shadcn/ui components |

---

## Code Patterns - MANDATORY

### Next.js 16+ Rules
- ❌ NEVER use `export const viewport` - use `<meta>` tags in head
- ❌ NEVER use Pages Router patterns (`getServerSideProps`, `getStaticProps`)
- ❌ NEVER use `next/head` - use Metadata API or `<head>` in layout
- ✅ Use App Router: `app/` directory, `page.tsx`, `layout.tsx`
- ✅ Use `next/script` with `strategy="afterInteractive"` for third-party scripts
- ✅ Use Server Components by default, `"use client"` only when needed
- ✅ Wrap `useSearchParams()` in `<Suspense>` for static generation

### React 19 Rules
- ✅ Use `use()` hook for promises when appropriate
- ✅ Prefer Server Components for data fetching
- ✅ Use React 19 form actions when beneficial

### TypeScript Rules
- ✅ Always define interfaces for props and data structures
- ✅ Use strict null checks - handle `undefined` and `null` explicitly
- ✅ Avoid `any` type - use `unknown` and narrow types
- ❌ NEVER ignore TypeScript errors with `@ts-ignore`

### Supabase Rules
- ✅ Use `@supabase/ssr` for server-side client creation
- ✅ Use service role client only for admin operations that bypass RLS
- ✅ Always handle auth state properly in client components
- ❌ NEVER expose service role key in client-side code

### Tailwind CSS 4.x Rules
- ✅ Configuration is in `app/globals.css` using CSS variables
- ❌ NEVER create `tailwind.config.js` - Tailwind 4 uses CSS-first config
- ✅ Use Shadcn/ui component patterns

---

## Design Patterns - MANDATORY

### UI/UX Standards
- ✅ Mobile-first responsive design
- ✅ Premium, modern aesthetics (not basic/minimal)
- ✅ Use Shadcn/ui components consistently
- ✅ Consistent spacing and typography
- ✅ Loading states for all async operations
- ✅ Error handling with user-friendly messages
- ❌ NEVER use placeholder images - generate real ones if needed
- ❌ NEVER leave skeleton/loader states as permanent

### Component Patterns
- ✅ Use Radix UI primitives through Shadcn/ui
- ✅ Colocate related files (component + styles if needed)
- ✅ Use `cn()` utility for conditional classNames
- ✅ Prefer composition over prop drilling

### API Routes
- ✅ All API routes in `app/api/` directory
- ✅ Return proper HTTP status codes
- ✅ Validate input with Zod when complex
- ✅ Handle errors gracefully

---

## File Structure

```
app/
├── (auth)/          # Auth-related pages (login, signup)
├── admin/           # Admin panel (platform management)
├── clinic/          # Clinic dashboard (authenticated users)
├── p/[unique_code]/ # Patient-facing pages (public)
├── api/             # API routes
└── layout.tsx       # Root layout
components/
├── ui/              # Shadcn/ui components
└── landing/         # Landing page components
lib/
├── supabase/        # Supabase client utilities
└── utils.ts         # Utility functions
```

---

## Before Writing Code

1. **Check package.json** for exact versions before using any API
2. **Search official docs** if unsure about current patterns
3. **Look at existing code** in the project for consistency
4. **Ask if unsure** rather than using potentially deprecated patterns

---

## Commit Messages

Use clear, descriptive commit messages:
- `feat:` New features
- `fix:` Bug fixes
- `refactor:` Code improvements
- `style:` UI/styling changes
- `docs:` Documentation

---

## Environment Variables

- `NEXT_PUBLIC_*` - Client-accessible variables
- Server-only variables should NOT have `NEXT_PUBLIC_` prefix
- Always use `.env.local` for local development
- Set production variables in Vercel dashboard

---

## Production Domain

- Production URL: `https://postcare.link`
- Contact email: `contact@postcare.link`
