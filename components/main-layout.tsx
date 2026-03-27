'use client';

import { ReactNode } from 'react';
import { Navbar } from './navbar';
import { Footer } from './footer';

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-24">
        {children}
      </main>
      <Footer />
    </div>
  );
}
