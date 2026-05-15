'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Ticket,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const portalMenuItems = [
  {
    label: 'Dashboard',
    href: '/portal',
    icon: LayoutDashboard,
  },
  {
    label: 'Solicitações',
    href: '/portal/solicitacoes',
    icon: Ticket,
  },
  {
    label: 'Documentos',
    href: '/portal/documentos',
    icon: FileText,
  },
  {
    label: 'Pagamentos',
    href: '/portal/pagamentos',
    icon: FileText,
  },
  {
    label: 'Perfil',
    href: '/portal/perfil',
    icon: Settings,
  },
];

export function PortalSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/portal') {
      return pathname === '/portal';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-brand-green text-white rounded-lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 w-64 h-screen bg-brand-green dark:bg-slate-900 text-white flex flex-col transition-transform md:translate-x-0 ${ isOpen ? 'translate-x-0' : '-translate-x-full'} z-40`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-opacity-20 border-white dark:border-slate-800">
          <Link href="/portal" className="flex items-center gap-2 font-bold text-lg">
            <span className="text-2xl">🌾</span>
            <span>Meu Portal</span>
          </Link>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {portalMenuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  active
                    ? 'bg-white text-brand-green font-semibold shadow-lg dark:bg-brand-green dark:text-white'
                    : 'text-white hover:bg-white hover:bg-opacity-15 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-opacity-20 border-white dark:border-slate-700 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-2 text-white hover:bg-white hover:bg-opacity-15 dark:hover:bg-slate-800 rounded-lg transition-all"
          >
            <span>← Site</span>
          </Link>
          <button className="w-full flex items-center gap-3 px-4 py-2 text-white hover:bg-red-600 dark:hover:bg-red-700 rounded-lg transition-all justify-start font-medium">
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        </div>
      </aside>

      {/* Overlay Mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
