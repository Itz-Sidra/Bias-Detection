# FairTrust AI - Documentation Index

Welcome! Here's a guide to all documentation files in this project.

## Quick Start

**New to the project?** Start here:
1. Read [SETUP.md](./SETUP.md) - Get the app running locally
2. Skim [CONVERSION_SUMMARY.md](./CONVERSION_SUMMARY.md) - Understand what was built
3. Reference [STYLING_CHEATSHEET.md](./STYLING_CHEATSHEET.md) - Common patterns

## Documentation Files

### 📋 [SETUP.md](./SETUP.md)
**Getting started and configuration**

- Quick start instructions
- Environment setup with Firebase
- File structure overview
- Common tasks (adding pages, updating theme)
- Troubleshooting guide
- Deployment options

**Read this if:** You're setting up the project for the first time.

---

### 📄 [CONVERSION_SUMMARY.md](./CONVERSION_SUMMARY.md)
**What changed and why**

- Overview of the HTML to Next.js conversion
- What was implemented
- Consistency guarantees
- Key features
- Next steps for development
- Maintenance guidelines

**Read this if:** You want to understand the architecture and what was converted.

---

### 🎨 [THEME_GUIDE.md](./THEME_GUIDE.md)
**Design system and theming**

- Color system (3-color palette)
- Typography standards
- Theme implementation details
- Component architecture
- CSS patterns and utilities
- Dark mode support
- Accessibility features
- Customization guide

**Read this if:** You need to understand the design system or customize colors/fonts.

---

### ⚡ [STYLING_CHEATSHEET.md](./STYLING_CHEATSHEET.md)
**Quick reference for styling**

- Color reference
- Common UI patterns (buttons, cards, forms)
- Typography hierarchy
- Spacing scale
- Layout patterns
- Responsive classes
- Common mistakes to avoid
- Dark mode guidance
- Accessibility essentials

**Read this if:** You're writing components and need quick styling examples.

---

## Key Concepts

### Theme Consistency
The entire application uses:
- **3-color palette**: Navy Blue, Accent Gold, Bright Blue
- **Single font stack**: Segoe UI with system fallbacks
- **Semantic design tokens**: Named colors like `primary-800`, `accent-500`
- **Shared components**: Navbar, Footer, DashboardLayout for consistency

### Architecture
```
Public Pages (/, /about, /contact)
├── MainLayout wrapper
├── Navbar (shared)
└── Footer (shared)

Auth Pages (/login, /signup)
├── Centered forms
└── Consistent styling

Dashboard Pages (/dashboard/*)
├── ProtectedRoute wrapper
├── DashboardLayout
└── Sidebar navigation
```

### Styling Approach
- **Tailwind CSS**: Utility-first styling
- **CSS Variables**: Theme colors in `globals.css`
- **No custom CSS**: Everything uses Tailwind utilities
- **Component-based**: Reusable components enforce consistency

## Project Structure

```
Documentation:
├── DOCUMENTATION_INDEX.md (← you are here)
├── SETUP.md               (Getting started)
├── CONVERSION_SUMMARY.md  (What was built)
├── THEME_GUIDE.md         (Design system)
└── STYLING_CHEATSHEET.md  (Quick patterns)

Application Code:
├── app/                   (Next.js pages)
├── components/            (Reusable components)
├── lib/                   (Utilities and hooks)
├── public/                (Static assets)
├── tailwind.config.js     (Theme configuration)
└── globals.css            (Global styles)

Configuration:
├── .env.example           (Environment template)
├── tsconfig.json          (TypeScript config)
├── package.json           (Dependencies)
└── next.config.js         (Next.js config)
```

## Common Tasks

### I want to...

#### **Add a new public page**
1. Create `app/your-page/page.tsx`
2. Import `MainLayout` from `@/components/main-layout`
3. Reference [STYLING_CHEATSHEET.md](./STYLING_CHEATSHEET.md) for patterns
4. Use `text-primary-800` for headings, `bg-accent-500` for buttons

#### **Add a new dashboard page**
1. Create `app/dashboard/your-page/page.tsx`
2. Wrap in `<ProtectedRoute>` and `<DashboardLayout>`
3. Update navbar items in `components/dashboard-layout.tsx`
4. Reference [STYLING_CHEATSHEET.md](./STYLING_CHEATSHEET.md) for patterns

#### **Change the colors**
1. Open `tailwind.config.js`
2. Update color values under `theme.extend.colors`
3. Or update CSS variables in `app/globals.css`
4. See [THEME_GUIDE.md](./THEME_GUIDE.md) for details

#### **Add a custom component**
1. Use Tailwind classes (no custom CSS)
2. Use semantic color names (`primary-800`, `accent-500`)
3. Follow patterns from [STYLING_CHEATSHEET.md](./STYLING_CHEATSHEET.md)
4. Place in `components/` directory
5. Export and import in pages

#### **Set up Firebase authentication**
1. Read [SETUP.md](./SETUP.md) - Environment Setup section
2. Copy `.env.example` to `.env.local`
3. Add your Firebase credentials
4. Authentication works automatically via `lib/firebase.ts`

#### **Connect to a backend API**
1. Update `NEXT_PUBLIC_API_URL` in `.env.local`
2. Use `apiClient` from `lib/api.ts` for requests
3. Auth token is automatically included
4. See examples in dashboard pages

## File Locations

### Component Files
```
components/
├── navbar.tsx              # Header on all pages
├── footer.tsx              # Footer on all pages
├── main-layout.tsx         # Wrapper for public pages
├── dashboard-layout.tsx    # Sidebar + header for dashboard
└── protected-route.tsx     # Auth protection wrapper
```

### Page Files
```
app/
├── page.tsx                # Home page
├── login/page.tsx          # Login
├── signup/page.tsx         # Signup
├── about/page.tsx          # About
├── contact/page.tsx        # Contact
└── dashboard/
    ├── page.tsx            # Dashboard home
    ├── upload/page.tsx     # Upload dataset
    ├── analysis/page.tsx   # Analyze bias
    ├── reports/page.tsx    # View reports
    └── settings/page.tsx   # User settings
```

### Utility Files
```
lib/
├── firebase.ts             # Firebase setup
├── api.ts                  # API client
├── auth-context.tsx        # Auth state management
└── auth-hooks.ts           # Auth actions
```

### Configuration Files
```
Root:
├── tailwind.config.js      # Tailwind theme
├── tsconfig.json           # TypeScript settings
├── package.json            # Dependencies
├── next.config.js          # Next.js settings
└── .env.example            # Environment template

Styles:
├── app/globals.css         # Global styles + theme
└── postcss.config.js       # CSS processing
```

## Frequently Asked Questions

**Q: How do I ensure consistency when adding new pages?**
A: Follow the patterns in [STYLING_CHEATSHEET.md](./STYLING_CHEATSHEET.md), use the color names defined there, and wrap pages with appropriate layout components.

**Q: Can I change the colors?**
A: Yes! Update `tailwind.config.js` or `globals.css`. See [THEME_GUIDE.md](./THEME_GUIDE.md) for details.

**Q: How do I add a new font?**
A: Don't. The project uses a single consistent font family. See [THEME_GUIDE.md](./THEME_GUIDE.md) to understand why.

**Q: Where do I put custom CSS?**
A: Don't use custom CSS. Use Tailwind utilities instead. See [STYLING_CHEATSHEET.md](./STYLING_CHEATSHEET.md) for patterns.

**Q: How do I handle authentication?**
A: Use the `useAuth()` hook from `@/lib/auth-context`. See `components/protected-route.tsx` for examples.

**Q: How do I make API calls?**
A: Use `apiClient` from `@/lib/api.ts`. It automatically adds auth tokens.

## Need Help?

1. **Setting up?** → Read [SETUP.md](./SETUP.md)
2. **Understanding architecture?** → Read [CONVERSION_SUMMARY.md](./CONVERSION_SUMMARY.md)
3. **Styling a component?** → Use [STYLING_CHEATSHEET.md](./STYLING_CHEATSHEET.md)
4. **Customizing theme?** → See [THEME_GUIDE.md](./THEME_GUIDE.md)
5. **External docs?**
   - [Next.js Documentation](https://nextjs.org/docs)
   - [Tailwind CSS](https://tailwindcss.com/docs)
   - [Firebase Documentation](https://firebase.google.com/docs)

---

## Summary

This Next.js project ensures **theme and font consistency** across all pages through:

✅ **3-color palette** applied everywhere  
✅ **Single font family** throughout the app  
✅ **Reusable components** (Navbar, Footer, DashboardLayout)  
✅ **Semantic design tokens** (primary-800, accent-500, etc.)  
✅ **Tailwind CSS utilities** (no custom CSS)  
✅ **Clear documentation** (this index + 4 guides)  

**Start with [SETUP.md](./SETUP.md) if you haven't already!**
