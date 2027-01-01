import { AdminSidebar } from '@/components/layout/AdminSidebar';

export const metadata = {
  title: 'Área Admin - AIVECA',
  description: 'Área restrita para administração da consultoria',
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <AdminSidebar />
      <main className="ml-0 md:ml-64 flex-1 bg-brand-cream dark:bg-slate-950">
        <div className="p-4 md:p-8">{children}</div>
      </main>
    </div>
  );
}
