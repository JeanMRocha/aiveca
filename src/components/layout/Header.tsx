'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  const publicLinks = [
    { href: '/servicos', label: 'Serviços' },
    { href: '/sobre', label: 'Sobre' },
    { href: '/blog', label: 'Blog' },
    { href: '/educacional', label: 'Educacional' },
    { href: '/contato', label: 'Contato' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-brand-cream">
      <nav className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="font-bold text-2xl text-brand-brown">
            AIVECA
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
                    : 'text-brand-brown hover:text-brand-green'
                )}
              >
                {link.label}
              </Link>
            ))}

            {/* Auth Links */}
            <div className="flex gap-4 border-l border-brand-cream pl-8">
              <Link
                href="/login"
                className="text-sm font-medium text-brand-brown hover:text-brand-green"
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
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-brand-brown" />
            ) : (
              <Menu className="w-6 h-6 text-brand-brown" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-4 border-t border-brand-cream pt-4">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors',
                  isActive(link.href)
                    ? 'text-brand-green'
                    : 'text-brand-brown hover:text-brand-green'
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-4 border-t border-brand-cream">
              <Link
                href="/login"
                className="flex-1 text-center py-2 text-sm font-medium text-brand-brown hover:text-brand-green"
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
