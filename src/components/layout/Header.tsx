'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Moon, Sun, User, Globe, LogOut } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [language, setLanguage] = useState('pt-BR');
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();
  const desktopMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    checkAuth();
  }, []);

  const handleNavigation = (href: string) => {
    setIsProfileMenuOpen(false);
    router.push(href);
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setUser(null);
    setIsProfileMenuOpen(false);
    router.push('/');
  };

  const isInPortalOrAdmin = pathname.startsWith('/portal') || pathname.startsWith('/admin');

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const isOutsideDesktop = desktopMenuRef.current && !desktopMenuRef.current.contains(target);
      const isOutsideMobile = mobileMenuRef.current && !mobileMenuRef.current.contains(target);

      if (isOutsideDesktop && isOutsideMobile) {
        setIsProfileMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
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

            {/* Profile Menu */}
            <div className="flex gap-2 border-l border-brand-cream dark:border-slate-800 pl-8 items-center relative" ref={desktopMenuRef}>
              <div className="relative">
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="p-2 rounded-lg hover:bg-brand-cream dark:hover:bg-slate-800 transition flex items-center gap-2"
                  aria-label="Menu de usuário"
                >
                  <User className="w-5 h-5 text-brand-brown dark:text-brand-cream" />
                </button>

                {/* Dropdown Menu */}
                {isProfileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-brand-cream dark:border-slate-700 py-2 z-50">
                    {/* User Info / Login Section */}
                    <div className="px-2 py-2 border-b border-brand-cream dark:border-slate-700">
                      {user ? (
                        <>
                          <div className="px-4 py-2 text-sm font-medium text-brand-brown dark:text-brand-cream">
                            {user.email}
                          </div>
                          <button
                            onClick={() => handleNavigation(isInPortalOrAdmin ? '/' : '/portal')}
                            className="block w-full text-left px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition font-medium"
                          >
                            {isInPortalOrAdmin ? '← Site' : '📊 Dashboard'}
                          </button>
                          <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition"
                          >
                            <LogOut className="w-4 h-4" />
                            Sair
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleNavigation('/login')}
                            className="block w-full text-left px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition"
                          >
                            Fazer Login
                          </button>
                          <button
                            onClick={() => handleNavigation('/cadastro')}
                            className="block w-full text-left px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition"
                          >
                            Criar Conta
                          </button>
                        </>
                      )}
                    </div>

                    {/* Language Section */}
                    <div className="px-2 py-2 border-b border-brand-cream dark:border-slate-700">
                      <div className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                        <Globe className="w-4 h-4" />
                        Idioma
                      </div>
                      <button
                        onClick={() => {
                          setLanguage('pt-BR');
                          setIsProfileMenuOpen(false);
                        }}
                        className={cn(
                          'block w-full text-left px-4 py-2 text-sm rounded transition',
                          language === 'pt-BR'
                            ? 'bg-brand-green text-white'
                            : 'text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700'
                        )}
                      >
                        Português (BR)
                      </button>
                      <button
                        onClick={() => {
                          setLanguage('en-US');
                          setIsProfileMenuOpen(false);
                        }}
                        className={cn(
                          'block w-full text-left px-4 py-2 text-sm rounded transition',
                          language === 'en-US'
                            ? 'bg-brand-green text-white'
                            : 'text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700'
                        )}
                      >
                        English
                      </button>
                      <button
                        onClick={() => {
                          setLanguage('es-ES');
                          setIsProfileMenuOpen(false);
                        }}
                        className={cn(
                          'block w-full text-left px-4 py-2 text-sm rounded transition',
                          language === 'es-ES'
                            ? 'bg-brand-green text-white'
                            : 'text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700'
                        )}
                      >
                        Español
                      </button>
                    </div>

                    {/* Theme Section */}
                    <div className="px-2 py-2">
                      <button
                        onClick={() => {
                          toggleTheme();
                          setIsProfileMenuOpen(false);
                        }}
                        className="flex w-full items-center gap-3 px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition"
                      >
                        {isDark ? (
                          <>
                            <Sun className="w-4 h-4" />
                            <span>Modo Claro</span>
                          </>
                        ) : (
                          <>
                            <Moon className="w-4 h-4" />
                            <span>Modo Escuro</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2 relative" ref={mobileMenuRef}>
            <div className="relative">
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="p-2 rounded-lg hover:bg-brand-cream dark:hover:bg-slate-800 transition"
                aria-label="Menu de usuário"
              >
                <User className="w-6 h-6 text-brand-brown dark:text-brand-cream" />
              </button>

              {/* Mobile Dropdown */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-brand-cream dark:border-slate-700 py-2 z-50">
                  {user ? (
                    <>
                      <div className="px-4 py-2 text-xs font-medium text-brand-brown dark:text-brand-cream">
                        {user.email}
                      </div>
                      <button
                        onClick={() => handleNavigation(isInPortalOrAdmin ? '/' : '/portal')}
                        className="block w-full text-left px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition font-medium"
                      >
                        {isInPortalOrAdmin ? '← Site' : '📊 Dashboard'}
                      </button>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition"
                      >
                        <LogOut className="w-4 h-4" />
                        Sair
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleNavigation('/login')}
                        className="block w-full text-left px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition"
                      >
                        Fazer Login
                      </button>
                      <button
                        onClick={() => handleNavigation('/cadastro')}
                        className="block w-full text-left px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition"
                      >
                        Criar Conta
                      </button>
                    </>
                  )}
                  <div className="border-t border-brand-cream dark:border-slate-700 my-2"></div>
                  <button
                    onClick={() => {
                      setLanguage('pt-BR');
                      setIsProfileMenuOpen(false);
                    }}
                    className={cn(
                      'block w-full text-left px-4 py-2 text-xs rounded transition',
                      language === 'pt-BR'
                        ? 'bg-brand-green text-white'
                        : 'text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700'
                    )}
                  >
                    Português
                  </button>
                  <button
                    onClick={() => {
                      setLanguage('en-US');
                      setIsProfileMenuOpen(false);
                    }}
                    className={cn(
                      'block w-full text-left px-4 py-2 text-xs rounded transition',
                      language === 'en-US'
                        ? 'bg-brand-green text-white'
                        : 'text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700'
                    )}
                  >
                    English
                  </button>
                  <div className="border-t border-brand-cream dark:border-slate-700 my-2"></div>
                  <button
                    onClick={() => {
                      toggleTheme();
                      setIsProfileMenuOpen(false);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-2 text-sm text-brand-brown dark:text-brand-cream hover:bg-brand-cream dark:hover:bg-slate-700 rounded transition"
                  >
                    {isDark ? (
                      <>
                        <Sun className="w-4 h-4" />
                        <span>Claro</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-4 h-4" />
                        <span>Escuro</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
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
