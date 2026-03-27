# FairTrust AI - Design System & Theme Guide

## Overview

This project has been converted from a traditional HTML/CSS/JavaScript application to a modern Next.js 16 application with a consistent, unified design system using Tailwind CSS and CSS variables.

## Color System

The entire application uses a carefully selected **3-color palette** for consistency:

### Primary Colors
- **Navy Blue** (`#1A2D4E`): Main brand color used for headers, nav, and primary text
  - Tailwind: `primary-800`, `primary-600`, `primary-50`
- **Accent Gold** (`#EBB255`): Call-to-action buttons and highlights
  - Tailwind: `accent-500`, `accent-600`, `accent-50`
- **Bright Blue** (`#4A90E2`): Links, focus states, and interactive elements
  - Tailwind: `primary-600`

### Neutral Colors
- **White/Off-white**: Backgrounds and cards
- **Light gray** (`#F8F9FA`): Secondary backgrounds
- **Dark gray** (`#5A6169`): Secondary text

## Typography

All pages use **2 font families** for optimal consistency:

### Font Stack
```css
font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
```

**All pages** use this consistent sans-serif stack. No decorative fonts are used, ensuring:
- Excellent readability
- Fast load times
- Consistent appearance across devices
- Accessibility compliance

### Font Sizes
- `h1`: 36px (font-weight: 700)
- `h2`: 28px (font-weight: 600)
- `h3`: 24px (font-weight: 600)
- `h4`: 20px (font-weight: 600)
- Body text: 16px (line-height: 1.6)

## Theme Implementation

### CSS Variables (in `globals.css`)
All design tokens are defined as CSS variables:

```css
:root {
  --primary-navy: #1A2D4E;
  --primary-blue: #4A90E2;
  --accent-gold: #EBB255;
  --background: #ffffff;
  --foreground: #1a1a1a;
  --border: #e0e0e0;
  --input: #f9f9f9;
}
```

### Tailwind Config (`tailwind.config.js`)
Colors are extended with semantic naming:

```javascript
colors: {
  primary: { 50, 100, 600, 700, 800, 900 },
  accent: { 50, 100, 500, 600, 700 },
  background: 'var(--background)',
  foreground: 'var(--foreground)',
  // ... etc
}
```

## Component Architecture

### Layout Components
All pages use consistent layout components:

- **Navbar** (`/components/navbar.tsx`): Fixed header with logo, nav links, and auth buttons
- **Footer** (`/components/footer.tsx`): Branded footer with company info and links
- **MainLayout** (`/components/main-layout.tsx`): Wrapper for public pages

### Dashboard Components
Protected pages use the dashboard layout:

- **DashboardLayout** (`/components/dashboard-layout.tsx`): Sidebar + header + content area
- **ProtectedRoute** (`/components/protected-route.tsx`): Route protection wrapper

## Theming Consistency Across Pages

### Public Pages
All public pages (`/`, `/about`, `/contact`, etc.) use:
- `MainLayout` wrapper for consistent header/footer
- Primary navy for headings
- Accent gold for CTA buttons
- Light gradient backgrounds

### Authentication Pages
Login/Signup pages (`/login`, `/signup`) feature:
- Centered card design with consistent spacing
- Primary colors for form elements
- Gradient backgrounds
- Modal dialogs for password reset

### Dashboard Pages
Protected pages (`/dashboard/*`) use:
- Dark sidebar with accent highlights
- Card-based content layout
- Primary navy for typography
- Accent gold for success states
- Color-coded status badges (red/yellow/green)

## CSS Design Patterns

### Button Styles
**Primary Buttons** (CTAs):
```html
<button class="bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:shadow-xl hover:-translate-y-1 transition-all">
  Call to Action
</button>
```

**Secondary Buttons**:
```html
<button class="border-2 border-primary-800 text-primary-800 hover:bg-primary-50">
  Secondary
</button>
```

### Card Styling
```html
<div class="bg-white border border-border rounded-2xl p-8 hover:shadow-lg transition-shadow">
  Content
</div>
```

### Form Elements
```html
<input class="w-full px-4 py-3 border border-border rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary-blue" />
```

## Tailwind Utility Usage

All styling follows these patterns:

- **Spacing**: Uses Tailwind scale (`p-4`, `m-8`, `gap-6`)
- **Colors**: Uses semantic tokens (`text-primary-800`, `bg-accent-500`)
- **Typography**: Uses semantic classes (`text-2xl font-bold`)
- **Responsive**: Mobile-first with `md:` and `lg:` prefixes
- **States**: Uses Tailwind state modifiers (`hover:`, `focus:`, `disabled:`)

## Dark Mode Support

The CSS variables support dark mode via `prefers-color-scheme`:

```css
@media (prefers-color-scheme: dark) {
  :root {
    --background: #0f1a2e;
    --foreground: #ffffff;
    /* ... etc */
  }
}
```

All components automatically support dark mode through semantic variable usage.

## Accessibility

All pages include:
- Semantic HTML elements (`main`, `header`, `nav`, `footer`)
- ARIA labels on interactive elements
- Focus states with ring outlines
- High contrast ratios (WCAG AA compliant)
- Screen reader only text with `.sr-only` class

## Adding New Pages

When creating new pages, follow this pattern:

```typescript
'use client';

import { MainLayout } from '@/components/main-layout';
import Link from 'next/link';

export default function NewPage() {
  return (
    <MainLayout>
      <div className="py-20 px-4">
        <div className="container">
          {/* Use these consistent color/spacing patterns */}
          <h1 className="text-4xl font-bold text-primary-800 mb-8">
            Page Title
          </h1>
          {/* Content */}
        </div>
      </div>
    </MainLayout>
  );
}
```

## Customization

To change the theme:

1. **Colors**: Update `tailwind.config.js` color values
2. **Fonts**: Modify the `fontFamily` section in `tailwind.config.js`
3. **Spacing/Sizing**: Adjust `spacing`, `fontSize`, `borderRadius` in config
4. **CSS Variables**: Update `:root` block in `globals.css` for dark mode support

## Summary

This design system ensures:
- ✅ **Consistent colors** across all pages (3-color palette)
- ✅ **Unified typography** (single font stack, semantic sizing)
- ✅ **Reusable components** (Navbar, Footer, DashboardLayout)
- ✅ **Accessible styling** (high contrast, semantic HTML, ARIA)
- ✅ **Responsive design** (mobile-first, Tailwind breakpoints)
- ✅ **Easy maintenance** (CSS variables, Tailwind config, component-based)

All pages automatically inherit the theme through the layout components and Tailwind classes.
