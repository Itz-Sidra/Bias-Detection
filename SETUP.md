# FairTrust AI - Setup Guide

## Project Overview

This is a modern Next.js 16 application for bias detection in AI models. It features:
- Unified design system with consistent theme and typography
- Firebase authentication
- Protected routes for dashboard access
- Responsive layout for all devices

## Quick Start

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 2. Environment Setup

Copy `.env.example` to `.env.local` and fill in your Firebase configuration:

```bash
cp .env.example .env.local
```

Get your Firebase config from:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project
3. Click ⚙️ → Project Settings
4. Copy your config values into `.env.local`

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## File Structure

```
app/
├── layout.tsx              # Root layout with providers
├── globals.css            # Global styles and theme
├── page.tsx               # Home page
├── login/page.tsx         # Login page
├── signup/page.tsx        # Signup page
├── about/page.tsx         # About page
├── contact/page.tsx       # Contact page
└── dashboard/
    ├── page.tsx           # Dashboard home
    ├── upload/page.tsx    # Upload dataset
    ├── analysis/page.tsx  # Analyze bias
    ├── reports/page.tsx   # View reports
    └── settings/page.tsx  # User settings

components/
├── navbar.tsx             # Navigation bar (all pages)
├── footer.tsx             # Footer (all pages)
├── main-layout.tsx        # Public pages layout
├── dashboard-layout.tsx   # Dashboard sidebar layout
├── protected-route.tsx    # Auth protection wrapper

lib/
├── firebase.ts            # Firebase config & setup
├── api.ts                 # API client with auth
├── auth-context.tsx       # Auth context provider
└── auth-hooks.ts          # Auth action hooks

public/                    # Static assets
tailwind.config.js         # Tailwind configuration
tsconfig.json              # TypeScript configuration
THEME_GUIDE.md             # Design system documentation
```

## Theme & Design System

See [THEME_GUIDE.md](./THEME_GUIDE.md) for:
- Color system and palette
- Typography standards
- Component architecture
- CSS patterns and utilities
- How to maintain consistency

**Key Points:**
- All pages use a unified 3-color palette (Navy, Gold, Blue)
- Consistent sans-serif font stack across entire app
- Tailwind CSS for styling with semantic tokens
- Component-based architecture for consistency

## Authentication Flow

1. **Public Pages**: Home, About, Contact (accessible to everyone)
2. **Auth Pages**: Login, Signup (redirect to dashboard if logged in)
3. **Protected Pages**: Dashboard, Upload, Analysis, Reports (require login)

Protected pages use the `<ProtectedRoute>` wrapper which:
- Checks if user is authenticated
- Shows loading state while checking
- Redirects to `/login` if not authenticated

## Key Components

### Navbar
- Fixed header on all public pages
- Shows auth buttons or user menu based on login state
- Mobile-responsive with hamburger menu

### DashboardLayout
- Collapsible sidebar with navigation
- Header with user profile and notifications
- Mobile-optimized layout

### MainLayout
- Navbar + footer wrapper for public pages
- Consistent spacing and containers

## Firebase Setup

1. Enable Authentication:
   - Go to Firebase Console → Authentication
   - Enable Email/Password provider
   - (Optional) Enable Google OAuth

2. Enable Firestore (for future data storage):
   - Go to Firestore Database
   - Create database in production mode
   - Set security rules as needed

## API Integration

The app includes an API client (`lib/api.ts`) for backend communication:

```typescript
import { apiClient } from '@/lib/api';

// Automatic auth token handling
const data = await apiClient.post('/analyze', { file: 'data.csv' });
```

Replace `NEXT_PUBLIC_API_URL` with your backend API endpoint.

## Deployment

### Vercel (Recommended)

```bash
npm run build
npm run start
```

Or connect your GitHub repo to Vercel for automatic deployments.

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build
CMD ["npm", "start"]
```

## Environment Variables for Production

When deploying, ensure these are set in your hosting platform:

```
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
NEXT_PUBLIC_API_URL (production API endpoint)
```

## Common Tasks

### Add a New Public Page

```typescript
// app/new-page/page.tsx
import { MainLayout } from '@/components/main-layout';

export default function NewPage() {
  return (
    <MainLayout>
      <div className="py-20 px-4">
        <div className="container">
          <h1 className="text-4xl font-bold text-primary-800">Title</h1>
          {/* Content */}
        </div>
      </div>
    </MainLayout>
  );
}
```

### Add a New Protected Page

```typescript
// app/dashboard/new-feature/page.tsx
import { ProtectedRoute } from '@/components/protected-route';
import { DashboardLayout } from '@/components/dashboard-layout';

export default function FeaturePage() {
  return (
    <ProtectedRoute>
      <DashboardLayout>
        {/* Content */}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
```

### Update Theme Colors

Edit `tailwind.config.js` colors section:

```javascript
colors: {
  primary: {
    50: '#f0f4f8',
    800: '#1A2D4E', // Change here
  },
  accent: {
    500: '#EBB255', // Change here
  },
}
```

## Troubleshooting

### Firebase Not Connecting
- Check `.env.local` has all required variables
- Verify Firebase project ID and API key are correct
- Enable Email/Password auth in Firebase Console

### Protected Routes Redirect to Login
- Ensure Firebase auth is properly configured
- Check browser console for auth errors
- Verify user is logged in via Firebase Console

### Styles Not Applying
- Run `npm install` to ensure Tailwind is installed
- Check that `globals.css` is imported in layout
- Verify `tailwind.config.js` includes correct paths

## Support & Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Firebase Docs](https://firebase.google.com/docs)
- [THEME_GUIDE.md](./THEME_GUIDE.md) - Design system details

## License

This project is private and confidential.
