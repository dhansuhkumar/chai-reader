# Chai Reader — Frontend Implementation

Chai Reader is an AI-powered book-commerce platform designed for discovering books, reading, and interacting with AI book companions. Built for Ailaysa Technologies.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# App will run at http://localhost:3000

# 3. Type check
npx tsc --noEmit

# 4. Production build test (62 static pages)
npm run build
```

---

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router) with static export capability (`output: "export"`).
- **Styling**: Tailwind CSS v4 with custom design tokens mapped in `app/globals.css` (`@theme`).
- **Icons**: Lucide React.
- **Language**: TypeScript (Strict type safety, 0 `any` types used).
- **State & Storage**: React Context + Platform Storage Adapter (Capacitor ready).

---

## 📱 Responsive Layout & Breakpoints

- **Mobile (< 768px)**: Optimized 5-tab fixed bottom navigation (`BottomNav`), touch-friendly horizontal scroll carousels, responsive grid columns.
- **Tablet (768px – 1024px)**: 64px compact icon-strip sidebar, fluid top search bar.
- **Desktop (≥ 1024px)**: Full 240px warm-cream sidebar (`#FFFDF3`), multi-column book grids, and slide-in drawer sidebars.

---

## ✨ Features Implemented

1. **Browse & Discovery Home (`/`)**:
   - Hero banner with quick navigation link to featured releases.
   - Oval genre image pills (*People*, *History*, *Politics*, *Kids*, *Education*) linking directly to curated shelves.
   - 11 horizontal carousel shelves for new arrivals, bestsellers, non-fiction, crime, business, tech, etc.
   - Promo cards section (*Recommended For You*) matching Figma styling.

2. **Book Detail Page (`/books/[slug]`)**:
   - Accurate ISBN book cover display.
   - Expandable book synopsis and author bio.
   - Structured product details table (Publisher, Publication Date, Language, Print Length).
   - Reader reviews section and recommended books shelf.

3. **Author Profile Page (`/authors/[slug]`) & Directory (`/authors`)**:
   - Author portrait, biography, and blue-styled genre tags matching Figma specifications.
   - Dual release sections (*Grid Carousel* & *Text-Forward List* view).

4. **Instant Live Search Overlay**:
   - Top search input with real-time dropdown matching books and authors as you type.
   - Displays cover thumbnails, authors, and star ratings with direct navigation links.

5. **Wishlist / Liked Books (`/wishlist`)**:
   - Top-right white heart icon on every book cover with toggle state.
   - TopBar heart button with live counter badge linking to the dedicated `/wishlist` grid page.
   - Persistent wishlist state via `lib/platform/storage.ts`.

6. **Interactive AI Assistant Drawer (`AiChatDrawer`)**:
   - Slide-in AI chat modal accessible via **"Chat Now"** or **"Chat with Author"** buttons.
   - Interactive prompt chips and simulated AI responses.

7. **Distraction-Free E-Reader Mode (`/read/[slug]`)**:
   - Clean ebook reader with font size scaling (14px–28px), font-family toggling (Serif/Sans), live reading progress bar, chapter pagination, and embedded AI chat.

8. **Settings & Preferences (`/settings`)**:
   - Appearance theme toggle (Light / Dark Mode).
   - Reader font preferences, AI response persona selection, and 2026 annual reading goal target.

---

## 🗂 Directory Structure

```
app/
├── authors/             # Authors directory & dynamic [slug] pages
├── books/               # Dynamic book detail [slug] pages
├── read/                # Distraction-free e-reader mode
├── shelf/               # Genre shelf grid pages (/shelf/[id])
├── settings/            # User settings & preferences
├── wishlist/            # Liked books collection
├── globals.css          # Tailwind CSS v4 design tokens & theme overrides
├── layout.tsx           # Root layout with Wishlist & Shell integration
└── page.tsx             # Home Browse page
components/
├── author/              # AuthorHero, AuthorAvatarChip, AuthorReleaseCard
├── book/                # BookCard, BookDetailClient, ShelfSection
├── chat/                # AiChatDrawer
├── home/                # GenreSection oval pills
├── layout/              # Sidebar, TopBar, Footer, BottomNav, Shell
├── reader/              # ReaderView
└── ui/                  # Button, Badge, Pill, Skeleton, WishlistHeart, ChaiReaderLogo, ThemeToggle
context/                 # WishlistContext state
lib/
├── api/                 # Data access layer & mock books/authors data
├── platform/            # Storage adapter (Capacitor ready)
└── utils/               # cn class utility
```

---

## 📄 License & Attribution

Designed and developed for the Chai Reader FE Assessment (Ailaysa Technologies Pvt Ltd).
