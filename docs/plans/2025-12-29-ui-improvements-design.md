# UI Improvements Design

**Date:** 2025-12-29
**Status:** Approved

## Overview

Comprehensive UI improvement covering:
- Simplify CSS (remove custom classes, use Tailwind only)
- Light theme consistency across all pages
- Fix flickering on animated cards
- Responsive design for entire website
- Split HeroBottom into smaller components

## 1. Simplify globals.css

### Before: ~700 lines
### After: ~50 lines

```css
@import "tailwindcss";

/* Lenis Smooth Scroll */
html.lenis, html.lenis body {
  height: auto;
}
.lenis.lenis-smooth {
  scroll-behavior: auto !important;
}
.lenis.lenis-stopped {
  overflow: hidden;
}

/* Base */
body {
  font-family: 'Inter', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Marquee animation */
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee {
  animation: marquee 40s linear infinite;
}
.animate-marquee:hover {
  animation-play-state: paused;
}
```

### Removed:
- CSS variables for dark theme
- `.glass`, `.glass-card`, `.glass-premium`
- `.blob-1`, `.blob-2`, `.blob-3`
- `.gradient-text`, `.gradient-text-animated`
- `.mesh-gradient`, `.bg-grid`
- `.btn-primary`, `.btn-secondary`
- `.noise` overlay
- All custom animations except marquee

## 2. Split HeroBottom into Components

```
src/components/home/
├── AboutSection.tsx      (~120 lines)
├── ServicesSection.tsx   (~150 lines)
├── AlumniSection.tsx     (~130 lines)
├── CTASection.tsx        (~100 lines)
└── index.ts
```

## 3. Fix Flickering Animations

### Pattern Change:
```tsx
// Before
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, delay }}
  className="... backdrop-blur-sm ..."
>

// After
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: "-50px" }}
  transition={{ duration: 0.4, delay, ease: "easeOut" }}
  className="... will-change-transform"
  style={{ transform: "translateZ(0)" }}
>
```

### Rules:
- Remove `backdrop-blur` from animated elements
- Use `y: 20` instead of `y: 30`
- Use `duration: 0.3-0.5` instead of `0.5-0.8`
- Add `margin: "-50px"` to trigger earlier
- Add `will-change-transform` class
- Avoid nested motion.div

## 4. Admin Dashboard Responsive

### Layout Changes:
```tsx
// layout.tsx
<main className="lg:ml-64 p-4 md:p-6 lg:p-8">

// Sidebar.tsx - Add mobile toggle
<div className="lg:hidden fixed top-0 ..."> {/* Mobile header */}
<aside className="... lg:translate-x-0 -translate-x-full"> {/* Collapsible */}
```

### Typography Scale:
| Element | Before | After |
|---------|--------|-------|
| Page title | `text-2xl` | `text-xl md:text-2xl` |
| Stat value | `text-2xl` | `text-xl md:text-2xl` |
| Section title | `text-lg` | `text-base md:text-lg` |

## 5. Public Pages Responsive

### Banner.tsx:
- Title: `text-4xl sm:text-5xl md:text-7xl lg:text-[8.5rem]`
- Floating card: `max-w-[calc(100%-3rem)] sm:max-w-xs md:max-w-md`

### Sections (About, Services, Alumni, CTA):
- Stats: `text-4xl sm:text-5xl md:text-6xl lg:text-7xl`
- Alumni cards height: `h-[280px] sm:h-[340px] md:h-[420px] lg:h-[460px]`
- Dark card padding: `px-4 sm:px-6 md:px-10 lg:px-14`
- Floating images: `hidden md:block`

### CampusArea & EventsArea:
- Heading: `text-2xl sm:text-3xl md:text-4xl lg:text-5xl`
- Grid: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
- Marquee cards: `min-w-[180px] sm:min-w-[200px] md:min-w-[220px]`

### Footer:
- Watermark: `text-4xl sm:text-6xl md:text-[10rem] lg:text-[14rem]`
- Bottom bar: `flex-col sm:flex-row gap-4`

## 6. Light Theme Consistency

### Color Mapping:
| Dark | Light |
|------|-------|
| `bg-background` / `bg-card` | `bg-white` / `bg-gray-50` |
| `text-white` | `text-gray-900` |
| `text-muted-foreground` | `text-gray-500` |
| `text-primary` | `text-blue-600` |
| `border-white/5` | `border-gray-200` |
| `bg-white/5` | `bg-gray-100` |
| `bg-card/40 backdrop-blur` | `bg-white shadow-sm` |
| `bg-primary/10` | `bg-blue-50` |

### Color Palette:
- Primary: `blue-600`, `blue-500`
- Accent: `amber-400`, `amber-500`
- Background: `white`, `gray-50`, `#F3F4F6`, `#FAFAFA`
- Text: `gray-900` (heading), `gray-500` (body), `gray-400` (muted)
- Border: `gray-200`, `gray-100`

## Files to Modify

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── admin/layout.tsx
│
├── components/
│   ├── admin/Sidebar.tsx
│   ├── home/
│   │   ├── AboutSection.tsx (new)
│   │   ├── ServicesSection.tsx (new)
│   │   ├── AlumniSection.tsx (new)
│   │   ├── CTASection.tsx (new)
│   │   └── index.ts (new)
│   ├── kabinet/
│   │   ├── KabinetInfo.tsx
│   │   ├── KabinetHero.tsx
│   │   ├── KabinetVisiMisi.tsx
│   │   └── KabinetProgram.tsx
│   ├── struktur/
│   │   ├── StrukturHero.tsx
│   │   ├── StrukturOrganisasi.tsx
│   │   └── StrukturDivisi.tsx
│   ├── alumni/
│   │   ├── AlumniHero.tsx
│   │   ├── AlumniCard.tsx
│   │   ├── AlumniFilter.tsx
│   │   └── AlumniList.tsx
│   ├── Banner.tsx
│   ├── CampusArea.tsx
│   ├── EventsArea.tsx
│   └── Footer.tsx
```
