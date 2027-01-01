import { PortalSidebar } from '@/components/layout/PortalSidebar';

export const metadata = {
  title: 'Meu Portal - AIVECA',
  description: 'Área do cliente para gerenciar solicitações de serviços',
  robots: { index: false, follow: false },
};

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <PortalSidebar />
      <main className="ml-0 md:ml-64 flex-1 bg-brand-cream dark:bg-slate-950">
        <div className="p-4 md:p-8">{children}</div>
      </main>
    </div>
  );
}
