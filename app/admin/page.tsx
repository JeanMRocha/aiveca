import Link from 'next/link';
import { ArrowRight, Ticket, Users, DollarSign, TrendingUp } from 'lucide-react';

const stats = [
  {
    label: 'Tickets Pendentes',
    value: '12',
    change: '+3 esta semana',
    icon: Ticket,
    color: 'text-brand-green',
    href: '/admin/tickets',
  },
  {
    label: 'Clientes Ativos',
    value: '48',
    change: '+5 este mês',
    icon: Users,
    color: 'text-brand-green',
    href: '/admin/clientes',
  },
  {
    label: 'Receita Pendente',
    value: 'R$ 24.500',
    change: '9 tickets em andamento',
    icon: DollarSign,
    color: 'text-brand-terracota',
    href: '/admin/tickets',
  },
  {
    label: 'Taxa de Conclusão',
    value: '94%',
    change: 'Últimos 30 dias',
    icon: TrendingUp,
    color: 'text-brand-brown',
    href: '/admin/tickets',
  },
];

const recentTickets = [
  {
    id: '1',
    client: 'João Silva',
    service: 'Crédito Rural PRONAF',
    status: 'em_andamento',
    date: '2024-03-18',
  },
  {
    id: '2',
    client: 'Maria Santos',
    service: 'Regularização CAR',
    status: 'aguardando_documentos',
    date: '2024-03-17',
  },
  {
    id: '3',
    client: 'Pedro Costa',
    service: 'Consultoria Técnica',
    status: 'pendente',
    date: '2024-03-16',
  },
  {
    id: '4',
    client: 'Ana Oliveira',
    service: 'ART CREA',
    status: 'concluido',
    date: '2024-03-15',
  },
];

const statusColors: Record<string, { bg: string; text: string }> = {
  pendente: { bg: 'bg-yellow-100 dark:bg-yellow-900', text: 'text-yellow-800 dark:text-yellow-200' },
  em_analise: { bg: 'bg-blue-100 dark:bg-blue-900', text: 'text-blue-800 dark:text-blue-200' },
  em_andamento: { bg: 'bg-purple-100 dark:bg-purple-900', text: 'text-purple-800 dark:text-purple-200' },
  aguardando_documentos: { bg: 'bg-orange-100 dark:bg-orange-900', text: 'text-orange-800 dark:text-orange-200' },
  concluido: { bg: 'bg-green-100 dark:bg-green-900', text: 'text-green-800 dark:text-green-200' },
  cancelado: { bg: 'bg-red-100 dark:bg-red-900', text: 'text-red-800 dark:text-red-200' },
};

const statusLabels: Record<string, string> = {
  pendente: 'Pendente',
  em_analise: 'Em Análise',
  em_andamento: 'Em Andamento',
  aguardando_documentos: 'Aguardando Documentos',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
};

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-brand-brown dark:text-white">
          Bem-vindo ao Painel Admin
        </h1>
        <p className="text-brand-brown-light dark:text-slate-400 mt-2">
          Gerencie tickets, serviços e clientes da AIVECA
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href}>
              <div className="bg-white dark:bg-slate-800 rounded-lg p-6 hover:shadow-lg transition cursor-pointer h-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-brand-brown-light dark:text-slate-400">
                    {stat.label}
                  </h3>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="mb-2">
                  <div className="text-3xl font-bold text-brand-brown dark:text-white">
                    {stat.value}
                  </div>
                  <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-1">
                    {stat.change}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Recent Tickets */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-brand-brown dark:text-white">
              Tickets Recentes
            </h2>
            <p className="text-sm text-brand-brown-light dark:text-slate-400 mt-1">
              Últimos tickets criados
            </p>
          </div>
          <Link
            href="/admin/tickets"
            className="flex items-center gap-2 text-brand-green font-semibold hover:opacity-80 transition"
          >
            Ver Todos
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-cream dark:border-slate-700">
                <th className="text-left py-3 px-4 font-semibold text-brand-brown dark:text-slate-300">
                  Cliente
                </th>
                <th className="text-left py-3 px-4 font-semibold text-brand-brown dark:text-slate-300">
                  Serviço
                </th>
                <th className="text-left py-3 px-4 font-semibold text-brand-brown dark:text-slate-300">
                  Status
                </th>
                <th className="text-left py-3 px-4 font-semibold text-brand-brown dark:text-slate-300">
                  Data
                </th>
                <th className="text-left py-3 px-4"></th>
              </tr>
            </thead>
            <tbody>
              {recentTickets.map((ticket) => {
                const colors = statusColors[ticket.status] || statusColors.pendente;
                return (
                  <tr
                    key={ticket.id}
                    className="border-b border-brand-cream dark:border-slate-700 hover:bg-brand-cream dark:hover:bg-slate-700 transition"
                  >
                    <td className="py-4 px-4 text-brand-brown dark:text-white font-medium">
                      {ticket.client}
                    </td>
                    <td className="py-4 px-4 text-brand-brown dark:text-slate-300">
                      {ticket.service}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${colors.bg} ${colors.text}`}
                      >
                        {statusLabels[ticket.status]}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-brand-brown-light dark:text-slate-400 text-xs">
                      {new Date(ticket.date).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-4 px-4">
                      <Link
                        href={`/admin/tickets/${ticket.id}`}
                        className="text-brand-green hover:underline font-semibold"
                      >
                        Ver
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/admin/tickets/novo" className="group">
          <div className="bg-brand-green dark:bg-brand-green dark:bg-opacity-20 text-white p-6 rounded-lg hover:shadow-lg transition cursor-pointer">
            <h3 className="font-bold mb-2">Novo Ticket</h3>
            <p className="text-sm text-opacity-90 mb-4">Criar uma nova solicitação</p>
            <div className="flex items-center gap-2 font-semibold group-hover:gap-3 transition-all">
              Começar <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </Link>

        <Link href="/admin/servicos" className="group">
          <div className="bg-brand-terracota dark:bg-brand-terracota dark:bg-opacity-20 text-white p-6 rounded-lg hover:shadow-lg transition cursor-pointer">
            <h3 className="font-bold mb-2">Gerenciar Serviços</h3>
            <p className="text-sm text-opacity-90 mb-4">Editar preços e prazos</p>
            <div className="flex items-center gap-2 font-semibold group-hover:gap-3 transition-all">
              Acessar <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </Link>

        <Link href="/admin/blog/novo" className="group">
          <div className="bg-brand-brown dark:bg-slate-800 text-white p-6 rounded-lg hover:shadow-lg transition cursor-pointer">
            <h3 className="font-bold mb-2">Novo Post</h3>
            <p className="text-sm text-opacity-90 mb-4">Publicar artigo no blog</p>
            <div className="flex items-center gap-2 font-semibold group-hover:gap-3 transition-all">
              Escrever <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
}
