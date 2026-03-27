'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useAuthActions } from '@/lib/auth-hooks';
import { useRouter } from 'next/navigation';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();
  const { logout } = useAuthActions();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full bg-white/98 z-1000 backdrop-blur-sm transition-all duration-300 ${
        isScrolled ? 'shadow-md py-3' : 'shadow-lg py-5'
      }`}
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-4 no-underline">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-800 to-primary-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg hover:scale-105 hover:rotate-1 transition-transform">
            F
          </div>
          <div>
            <div className="text-2xl font-black text-primary-800">
              Fair<span className="text-accent-500">Trust</span>
            </div>
            <div className="text-xs font-semibold text-accent-500 tracking-widest uppercase">
              AI FAIRNESS
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-lg font-semibold text-primary-800 relative pb-2 transition-colors hover:text-accent-500 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-1 after:bg-accent-500 after:rounded-sm after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Auth Actions */}
        <div className="hidden md:flex gap-4 items-center">
          {user ? (
            <>
              <span className="text-sm text-primary-600 font-medium">
                {user.email}
              </span>
              <button
                onClick={handleLogout}
                className="px-7 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-accent-500 to-accent-600 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-7 py-3 rounded-lg font-semibold text-primary-800 border-2 border-primary-800 hover:bg-primary-50 transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="px-7 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-accent-500 to-accent-600 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden bg-none border-none text-2xl text-primary-800 cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg font-semibold text-primary-800 hover:text-accent-500 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-border pt-4 flex flex-col gap-2">
              {user ? (
                <>
                  <span className="text-sm text-primary-600 font-medium py-2">
                    {user.email}
                  </span>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="px-4 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-accent-500 to-accent-600 text-center"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="px-4 py-3 rounded-lg font-semibold text-primary-800 border-2 border-primary-800 text-center hover:bg-primary-50 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="px-4 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-accent-500 to-accent-600 text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
