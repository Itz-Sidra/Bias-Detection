# FairTrust AI - Bias Detection Platform

A modern Next.js 16 application for detecting and analyzing bias in machine learning models, built with a unified design system ensuring consistent theming and typography across all pages.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-blue?logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-10-orange?logo=firebase)](https://firebase.google.com/)

## Features

### Core Functionality
- 🔐 **Firebase Authentication** - Secure login/signup with email and password
- 📊 **Bias Detection** - Analyze machine learning models for bias
- 📈 **Analytics Dashboard** - View fairness metrics and reports
- 📤 **Dataset Upload** - Upload and analyze your data
- 💾 **Report Generation** - Detailed fairness analysis reports
- ⚙️ **User Settings** - Manage account preferences

### Design & UX
- 🎨 **Unified Design System** - 3-color palette across entire app
- 📝 **Consistent Typography** - Single font family throughout
- 📱 **Responsive Layout** - Mobile-first design with breakpoints
- 🌓 **Dark Mode Support** - Automatic system preference detection
- ♿ **Accessibility** - WCAG AA compliant with semantic HTML
- ⚡ **Fast Performance** - Next.js optimization and code splitting

## Quick Start

### Prerequisites
- Node.js 18+ and npm/pnpm/yarn
- Firebase account with authentication enabled

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd bias-detection

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Firebase credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
app/                       # Next.js pages
├── layout.tsx            # Root layout with providers
├── globals.css           # Global styles and theme
├── page.tsx              # Home page
├── login/page.tsx        # Login page
├── signup/page.tsx       # Signup page
└── dashboard/            # Protected routes
    ├── page.tsx, upload/, analysis/, reports/, settings/

components/              # Reusable components
├── navbar.tsx           # Navigation (consistent)
├── footer.tsx           # Footer (consistent)
├── main-layout.tsx      # Public pages wrapper
├── dashboard-layout.tsx # Dashboard wrapper
└── protected-route.tsx  # Auth protection

lib/                      # Utilities
├── firebase.ts          # Firebase config
├── api.ts               # API client
├── auth-context.tsx     # Auth state
└── auth-hooks.ts        # Auth actions
```

## Theme & Design System

### Colors (3-Color Palette)
- **Primary Navy**: `#1A2D4E` - Main brand
- **Accent Gold**: `#EBB255` - CTAs
- **Bright Blue**: `#4A90E2` - Links

### Typography
- **Font**: Segoe UI with system fallbacks
- **Consistent sizing** across all pages
- **Semantic tokens** in Tailwind config

### Consistency
- ✅ Same 3-color palette everywhere
- ✅ Single font family throughout
- ✅ Reusable layout components
- ✅ Semantic design tokens
- ✅ No custom CSS (pure Tailwind)

See [THEME_GUIDE.md](./THEME_GUIDE.md) for complete design system.

## Documentation

- **[SETUP.md](./SETUP.md)** - Getting started
- **[THEME_GUIDE.md](./THEME_GUIDE.md)** - Design system
- **[STYLING_CHEATSHEET.md](./STYLING_CHEATSHEET.md)** - Quick patterns
- **[CONVERSION_SUMMARY.md](./CONVERSION_SUMMARY.md)** - What was built
- **[DOCUMENTATION_INDEX.md](./DOCUMENTATION_INDEX.md)** - All docs

## Development

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run start      # Start production
npm run type-check # Check TypeScript
```

## Key Features

### Unified Design System
Every page uses:
- Same 3 colors (Navy, Gold, Blue)
- Same font (Segoe UI)
- Same components (Navbar, Footer)
- Same spacing scale (Tailwind)

### Authentication
- Firebase integration
- Protected dashboard routes
- Auto-redirects unauthenticated users

### Responsive
- Mobile-first design
- Tailwind breakpoints
- Collapsible sidebar
- Hamburger menu

### Accessible
- Semantic HTML
- ARIA labels
- High contrast
- Keyboard navigation

## Deployment

### Vercel (Recommended)
```bash
npm run build
npm run start
```

### Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## Browser Support
- Chrome, Firefox, Safari, Edge (latest versions)

## License
Private and confidential.

---

**Start with [SETUP.md](./SETUP.md) to get running!**
