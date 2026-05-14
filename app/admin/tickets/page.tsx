import Link from 'next/link';
import { Plus, Search, Filter } from 'lucide-react';

const tickets = [
  {
    id: '1',
    client: 'João Silva',
    service: 'Crédito Rural PRONAF',
    status: 'em_andamento',
    priority: 'alta',
    date: '2024-03-18',
    value: 'R$ 3.500',
  },
  {
    id: '2',
    client: 'Maria Santos',
    service: 'Regularização CAR',
    status: 'aguardando_documentos',
    priority: 'normal',
    date: '2024-03-17',
    value: 'R$ 2.000',
  },
  {
    id: '3',
    client: 'Pedro Costa',
    service: 'Consultoria Técnica',
    status: 'pendente',
    priority: 'normal',
    date: '2024-03-16',
    value: 'R$ 1.500',
  },
  {
    id: '4',
    client: 'Ana Oliveira',
    service: 'ART CREA',
    status: 'concluido',
    priority: 'normal',
    date: '2024-03-15',
    value: 'R$ 2.500',
  },
  {
    id: '5',
    client: 'Carlos Mendez',
    service: 'Crédito Rural Custeio',
    status: 'em_analise',
    priority: 'urgente',
    date: '2024-03-14',
    value: 'R$ 5.000',
  },
  {
    id: '6',
    client: 'Fernanda Lima',
    service: 'Georreferenciamento',
    status: 'em_andamento',
    priority: 'normal',
    date: '2024-03-13',
    value: 'R$ 3.000',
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

const priorityColors: Record<string, { bg: string; text: string }> = {
  baixa: { bg: 'bg-slate-100 dark:bg-slate-700', text: 'text-slate-700 dark:text-slate-300' },
  normal: { bg: 'bg-slate-100 dark:bg-slate-700', text: 'text-slate-700 dark:text-slate-300' },
  alta: { bg: 'bg-orange-100 dark:bg-orange-900', text: 'text-orange-700 dark:text-orange-300' },
  urgente: { bg: 'bg-red-100 dark:bg-red-900', text: 'text-red-700 dark:text-red-300' },
};

const statusLabels: Record<string, string> = {
  pendente: 'Pendente',
  em_analise: 'Em Análise',
  em_andamento: 'Em Andamento',
  aguardando_documentos: 'Aguardando Documentos',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
};

const priorityLabels: Record<string, string> = {
  baixa: 'Baixa',
  normal: 'Normal',
  alta: 'Alta',
  urgente: 'Urgente',
};

export const metadata = {
  title: 'Gerenciamento de Tickets - Admin AIVECA',
};

export default function TicketsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-col md:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-brown dark:text-white">Tickets</h1>
          <p className="text-brand-brown-light dark:text-slate-400 mt-1">
            Total de {tickets.length} solicitações
          </p>
        </div>
        <Link
          href="/admin/tickets/novo"
          className="flex items-center gap-2 px-6 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition"
        >
          <Plus className="w-5 h-5" />
          Novo Ticket
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-4 flex items-center gap-4 flex-col md:flex-row">
        <div className="flex-1 relative w-full">
          <Search className="absolute left-4 top-3 text-brand-brown-light dark:text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar por cliente ou serviço..."
            className="w-full pl-12 pr-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border-2 border-brand-cream dark:border-slate-600 rounded-lg text-brand-brown dark:text-white hover:bg-brand-cream dark:hover:bg-slate-700 transition">
          <Filter className="w-5 h-5" />
          Filtrar
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-cream dark:border-slate-700 bg-brand-cream dark:bg-slate-700">
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Cliente
                </th>
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Serviço
                </th>
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Status
                </th>
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Prioridade
                </th>
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Valor
                </th>
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Data
                </th>
                <th className="text-center py-4 px-6"></th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => {
                const statusColor = statusColors[ticket.status] || statusColors.pendente;
                const priorityColor = priorityColors[ticket.priority] || priorityColors.normal;

                return (
                  <tr
                    key={ticket.id}
                    className="border-b border-brand-cream dark:border-slate-700 hover:bg-brand-cream dark:hover:bg-slate-700 transition"
                  >
                    <td className="py-4 px-6 text-brand-brown dark:text-white font-medium">
                      {ticket.client}
                    </td>
                    <td className="py-4 px-6 text-brand-brown dark:text-slate-300">
                      {ticket.service}
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColor.bg} ${statusColor.text}`}
                      >
                        {statusLabels[ticket.status]}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${priorityColor.bg} ${priorityColor.text}`}
                      >
                        {priorityLabels[ticket.priority]}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-brand-brown dark:text-slate-300 font-medium">
                      {ticket.value}
                    </td>
                    <td className="py-4 px-6 text-brand-brown-light dark:text-slate-400 text-xs">
                      {new Date(ticket.date).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-4 px-6 text-center">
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
    </div>
  );
}
