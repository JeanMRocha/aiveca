'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const isActive = (href: string) => pathname === href;

  const publicLinks = [
    { href: '/servicos', label: 'Serviços' },
    { href: '/sobre', label: 'Sobre' },
    { href: '/blog', label: 'Blog' },
    { href: '/educacional', label: 'Educacional' },
    { href: '/contato', label: 'Contato' },
  ];

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);

    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-brand-cream dark:border-slate-800">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-brand-green rounded-full flex items-center justify-center text-white font-bold text-lg">
              A
            </div>
            <span className="font-bold text-xl text-brand-brown dark:text-brand-cream hidden sm:inline">AIVECA</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 items-center">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  isActive(link.href)
                    ? 'text-brand-green'
                    : 'text-brand-brown dark:text-brand-cream hover:text-brand-green dark:hover:text-brand-green'
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* Auth Links + Theme Toggle */}
            <div className="flex gap-4 border-l border-brand-cream dark:border-slate-800 pl-8 items-center">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-brand-cream dark:hover:bg-slate-800 transition"
                aria-label="Alternar tema"
              >
                {isDark ? (
                  <Sun className="w-5 h-5 text-brand-cream" />
                ) : (
                  <Moon className="w-5 h-5 text-brand-brown" />
                )}
              </button>
              <Link
                href="/login"
                className="text-sm font-medium text-brand-brown dark:text-brand-cream hover:text-brand-green dark:hover:text-brand-green"
              >
                Entrar
              </Link>
              <Link
                href="/cadastro"
                className="px-4 py-2 bg-brand-green text-white rounded text-sm font-medium hover:bg-opacity-90"
              >
                Cadastrar
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-brand-cream dark:hover:bg-slate-800 transition"
              aria-label="Alternar tema"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-brand-cream" />
              ) : (
                <Moon className="w-5 h-5 text-brand-brown" />
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-brand-brown dark:text-brand-cream" />
              ) : (
                <Menu className="w-6 h-6 text-brand-brown dark:text-brand-cream" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-4 border-t border-brand-cream dark:border-slate-800 pt-4">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  isActive(link.href)
                    ? 'text-brand-green'
                    : 'text-brand-brown dark:text-brand-cream hover:text-brand-green dark:hover:text-brand-green'
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-4 border-t border-brand-cream dark:border-slate-800">
              <Link
                href="/login"
                className="flex-1 text-center py-2 text-sm font-medium text-brand-brown dark:text-brand-cream hover:text-brand-green dark:hover:text-brand-green"
              >
                Entrar
              </Link>
              <Link
                href="/cadastro"
                className="flex-1 text-center py-2 bg-brand-green text-white rounded text-sm font-medium hover:bg-opacity-90"
              >
                Cadastrar
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
