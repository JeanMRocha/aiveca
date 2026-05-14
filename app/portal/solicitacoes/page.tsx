import Link from ''next/link'';
import { Plus } from ''lucide-react'';

const clientTickets = [
  {
    id: ''1'',
    service: ''Crédito Rural PRONAF'',
    status: ''em_andamento'',
    date: ''2024-03-18'',
    value: ''R$ 3.500'',
    progress: 60,
  },
  {
    id: ''2'',
    service: ''Regularização CAR'',
    status: ''aguardando_documentos'',
    date: ''2024-03-17'',
    value: ''R$ 2.000'',
    progress: 40,
  },
];

const statusLabels: Record<string, string> = {
  pendente: ''Pendente'',
  em_analise: ''Em Análise'',
  em_andamento: ''Em Andamento'',
  aguardando_documentos: ''Aguardando Documentos'',
  concluido: ''Concluído'',
  cancelado: ''Cancelado'',
};

export const metadata = {
  title: ''Minhas Solicitações - Portal AIVECA'',
};

export default function ClientTicketsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-col md:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-brown dark:text-white">
            Minhas Solicitações
          </h1>
          <p className="text-brand-brown-light dark:text-slate-400 mt-1">
            Total de {clientTickets.length} solicitações
          </p>
        </div>
        <Link
          href="/portal/solicitacoes/nova"
          className="flex items-center gap-2 px-6 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition"
        >
          <Plus className="w-5 h-5" />
          Nova Solicitação
        </Link>
      </div>

      {/* Tickets List */}
      <div className="space-y-4">
        {clientTickets.map((ticket) => (
          <Link
            key={ticket.id}
            href={`/portal/solicitacoes/${ticket.id}`}
            className="block"
          >
            <div className="bg-white dark:bg-slate-800 rounded-lg p-6 hover:shadow-lg transition">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-brand-brown dark:text-white">
                    {ticket.service}
                  </h3>
                  <p className="text-sm text-brand-brown-light dark:text-slate-400 mt-1">
                    Criado em {new Date(ticket.date).toLocaleDateString(''pt-BR'')}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${ ticket.status === ''em_andamento'' ? ''bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'' : ticket.status === ''aguardando_documentos'' ? ''bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200'' : ''bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200''}`}>
                  {statusLabels[ticket.status]}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-brand-brown-light dark:text-slate-400">
                    Progresso
                  </p>
                  <p className="text-sm font-semibold text-brand-brown dark:text-white">
                    {ticket.progress}%
                  </p>
                </div>
                <div className="w-full h-2 bg-brand-cream dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-green transition-all"
                    style={{ width: `${ticket.progress}%` }}
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-brand-green">
                  {ticket.value}
                </p>
                <p className="text-sm text-brand-green font-semibold">
                  Ver detalhes →
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
