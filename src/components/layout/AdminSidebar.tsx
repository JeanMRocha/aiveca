'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Ticket,
  Users,
  Settings,
  FileText,
  BookOpen,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const adminMenuItems = [
  {
    label: 'Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    label: 'Tickets',
    href: '/admin/tickets',
    icon: Ticket,
  },
  {
    label: 'Clientes',
    href: '/admin/clientes',
    icon: Users,
  },
  {
    label: 'Serviços',
    href: '/admin/servicos',
    icon: Settings,
  },
  {
    label: 'Blog',
    href: '/admin/blog',
    icon: FileText,
  },
  {
    label: 'Educacional',
    href: '/admin/conteudo',
    icon: BookOpen,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/admin') {
      return pathname === '/admin';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Menu Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-brand-brown text-white rounded-lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 w-64 h-screen bg-brand-brown dark:bg-slate-900 text-white flex flex-col transition-transform md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } z-40`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-brand-brown-light dark:border-slate-800">
          <Link href="/admin" className="flex items-center gap-2 font-bold text-lg">
            <span className="text-2xl">🌾</span>
            <span>AIVECA Admin</span>
          </Link>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {adminMenuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  active
                    ? 'bg-brand-green text-white font-semibold shadow-lg'
                    : 'text-brand-cream hover:bg-brand-brown-light dark:hover:bg-slate-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-brand-brown-light dark:border-slate-800 space-y-2">
          <Link
            href="/portal"
            className="flex items-center gap-3 px-4 py-2 text-brand-cream hover:bg-brand-brown-light dark:hover:bg-slate-800 rounded-lg transition"
          >
            <Users className="w-5 h-5" />
            <span>Ir para Portal</span>
          </Link>
          <button className="w-full flex items-center gap-3 px-4 py-2 text-brand-cream hover:bg-red-600 rounded-lg transition justify-start">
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
