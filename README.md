# Chai Reader

An AI-powered book-commerce platform for discovering books, reading, and "chatting with books" — built for Ailaysa Technologies Pvt Ltd.

## Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
# → Open http://localhost:3000

# Type-check (zero errors expected)
npx tsc --noEmit

# Lint
npm run lint
```

## Routes

| URL | Page |
|---|---|
| `/` | Home / Browse — hero, genre circles, 11 shelves |
| `/books/[slug]` | Book Detail — cover, synopsis, product details, reviews, recommendations |
| `/authors/[slug]` | Author Profile — hero, two "Our New Releases" sections |

**Example URLs:**
- `http://localhost:3000/books/death-before-breakfast`
- `http://localhost:3000/authors/jk-rowling`
- `http://localhost:3000/authors/morgan-housel`

## Technology Stack

| Library | Version | Why |
|---|---|---|
| **Next.js** | 16 | Required by brief; App Router for RSC + static export compatibility |
| **React** | 19 | Peer dependency |
| **TypeScript** | 5 | Required by brief; full type coverage, no `any` |
| **Tailwind CSS** | v4 | Recommended by brief; v4 CSS-based theming maps 1:1 to design tokens |
| **Lucide React** | latest | Consistent, tree-shakeable icon set; React 19 compatible |
| **clsx + tailwind-merge** | latest | Conflict-free class merging for conditional component styles |

## Project Structure

```
app/
  layout.tsx                     # Root layout — wraps Shell + Inter font
  page.tsx                       # Home / Browse
  loading.tsx                    # Home loading skeleton
  globals.css                    # Tailwind v4 @theme token block + base styles
  books/[slug]/
    page.tsx                     # Book Detail
    loading.tsx                  # Book loading skeleton
    not-found.tsx                # 404 for unknown slugs
  authors/[slug]/
    page.tsx                     # Author Profile
    loading.tsx                  # Author loading skeleton
components/
  ui/                            # Button, Badge, Pill, Skeleton, CarouselArrow,
  │                              # Breadcrumb, EmptyState, ErrorCard, ExpandableText
  layout/                        # Sidebar, TopBar, Footer, Shell, BottomNav
  book/                          # BookCard, ShelfSection
  author/                        # AuthorHero, AuthorAvatarChip, AuthorReleaseCard
lib/
  api/
    books.ts                     # getShelf, getBook, getAllShelves, getRecommendations
    authors.ts                   # getAuthor, getReviewsForBook
    mock/
      booksData.ts               # 34 realistic book records + shelf maps
      authorsData.ts             # 10 author records + review data
  platform/
    storage.ts                   # Capacitor-swappable localStorage adapter
  utils/
    cn.ts                        # clsx + tailwind-merge utility
styles/
  tokens.ts                      # TypeScript design token constants (mirrors globals.css)
types/
  index.ts                       # Book, Author, Shelf, Review, ProductDetail interfaces
docs/
  PRD.md                         # Product Requirements Document
```

## Assumptions Made

1. **Font family** — Used `Inter` as the body font (loaded via `next/font/google`). The Figma PDF embeds fonts as unnamed Type 3 glyphs, making programmatic extraction unreliable. `// TODO: verify against Figma` comment is present on both the token file and layout.tsx.

2. **Mobile layout** — Desktop export only was provided. Decisions made:
   - **Sidebar → Bottom Nav** at `<768px` (5 tabs: Browse, New Arrivals, Bestsellers, Authors, Settings). Rationale: better Capacitor/iOS one-thumb reach than a hamburger; persistent navigation without an extra gesture.
   - **Sidebar → icon strip** at `768px–1279px` (64px, labels hidden).
   - **Shelf carousels** remain horizontally scrollable at all breakpoints (native touch scroll on mobile).
   - **Hero banner** stacks text above image on mobile.
   - **Book card grid** collapses from 5–6 cols (desktop) → 3–4 (tablet) → 2 (mobile) in the horizontal scroll container.

3. **"Read More" / expand-collapse** — Implemented as local client-side toggle (`ExpandableText` component). The PRD did not specify a separate "Read More" page.

4. **Login flow** — Out of scope. The Login button exists in TopBar with correct styling (outlined variant) but does not open a modal or route anywhere. A future modal/auth route would hook into the button's `onClick`.

5. **Search behavior** — No search results screen was shown in the Figma export. The search input exists and captures keystrokes client-side. A full search page (`/search?q=...`) with results filtering against `allBooks` would be the next natural step.

6. **Capacitor readiness** — No actual Capacitor config was scaffolded (no native build needed), but the architecture enforces the constraint:
   - All data access through `lib/api/*` (no Server Actions, no route handlers)
   - Browser APIs only in `lib/platform/storage.ts`
   - `output: 'export'` is a one-line toggle in `next.config.ts`
   - `generateStaticParams()` is exported from both dynamic route files

7. **Image optimisation** — `unoptimized: true` is set in `next.config.ts` to allow `next/image` to work when `output: 'export'` is enabled. Mock data uses `picsum.photos` with deterministic seeds so the same book/author always gets the same image.

8. **Button hex** — Confirmed as charcoal `#2E2E2E` from the user's manual Figma inspection (not the blue value suggested by the PDF subagent analysis). Blue `#0D5FD6` is reserved for logo wordmark and footer link text only.

## Responsive Layout Decisions

| Breakpoint | Sidebar | Content | Cards per row |
|---|---|---|---|
| Mobile < 768px | Hidden → BottomNav | Full width | 2 (scroll) |
| Tablet 768–1279px | Icon strip (64px) | ml-16 offset | 3–4 (scroll) |
| Desktop ≥ 1280px | Full labels (240px) | ml-60 offset | 5–6 (scroll) |

## Trade-offs

| Decision | Trade-off |
|---|---|
| Tailwind v4 CSS `@theme` instead of `tailwind.config.ts` | v4 is still evolving; some third-party libraries expect v3 config. Chosen because the scaffold installed v4 and the CSS-native approach aligns with the direction of the framework. |
| Mock data in TypeScript files (not JSON) | Allows importing types directly; slightly increases bundle size vs. pure JSON, but negligible for static data of this scale. |
| Server Components for pages + Client Components for carousel/expand | Best practice for Next.js App Router — pages benefit from RSC serialisation, carousels need event handlers. |
| `picsum.photos` for cover images | Deterministic and always available; doesn't require storing image assets. Replace with real CDN URLs in production. |
| Bottom nav over hamburger on mobile | Better Capacitor/iOS UX; persistent visibility; easier one-handed use. Documented here per brief requirement. |

## Improvements with More Time

- [ ] Real backend integration — `lib/api/books.ts` calls are already shaped like REST endpoints; swap mock return for `fetch()` calls
- [ ] Full search page `/search?q=` with client-side filtering and keyboard navigation
- [ ] Login modal / auth flow (NextAuth.js or Supabase Auth)
- [ ] Wishlist persistence via `lib/platform/storage.ts` (already Capacitor-ready)
- [ ] Capacitor native build setup (`capacitor.config.ts`, `@capacitor/core`, `@capacitor/ios`)
- [ ] Pagination on reviews + "load more" for shelves
- [ ] Dark mode theme (CSS custom properties are already structured for easy dual-theme support)
- [ ] Storybook for component documentation
- [ ] Vitest + Testing Library unit tests for core components
- [ ] Real book cover images from Open Library / publisher CDN
- [ ] Animated page transitions with Framer Motion
- [ ] PWA manifest + service worker for offline reading queue
