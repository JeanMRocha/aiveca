import Link from ''next/link'';
import { Plus, Ticket, DollarSign, FileText } from ''lucide-react'';

const clientTickets = [
  {
    id: ''1'',
    service: ''Crédito Rural PRONAF'',
    status: ''em_andamento'',
    date: ''2024-03-18'',
    value: ''R$ 3.500'',
  },
  {
    id: ''2'',
    service: ''Regularização CAR'',
    status: ''aguardando_documentos'',
    date: ''2024-03-17'',
    value: ''R$ 2.000'',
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

export default function PortalDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-brand-brown dark:text-white">
          Bem-vindo ao Seu Portal
        </h1>
        <p className="text-brand-brown-light dark:text-slate-400 mt-2">
          Acompanhe suas solicitações de serviços
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-brown-light dark:text-slate-400">
              Solicitações Ativas
            </h3>
            <Ticket className="w-6 h-6 text-brand-green" />
          </div>
          <div className="text-3xl font-bold text-brand-brown dark:text-white">
            2
          </div>
          <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-2">
            1 em análise, 1 aguardando documentos
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-brown-light dark:text-slate-400">
              Valor Total
            </h3>
            <DollarSign className="w-6 h-6 text-brand-green" />
          </div>
          <div className="text-3xl font-bold text-brand-green">
            R$ 5.500
          </div>
          <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-2">
            Em solicitações pendentes
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-brand-brown-light dark:text-slate-400">
              Documentos
            </h3>
            <FileText className="w-6 h-6 text-brand-green" />
          </div>
          <div className="text-3xl font-bold text-brand-brown dark:text-white">
            3
          </div>
          <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-2">
            Enviados e pendentes
          </p>
        </div>
      </div>

      {/* Recent Tickets */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-brand-brown dark:text-white">
              Solicitações Recentes
            </h2>
            <p className="text-sm text-brand-brown-light dark:text-slate-400 mt-1">
              Suas solicitações de serviço
            </p>
          </div>
          <Link
            href="/portal/solicitacoes/nova"
            className="flex items-center gap-2 px-6 py-2 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition"
          >
            <Plus className="w-4 h-4" />
            Nova
          </Link>
        </div>

        <div className="space-y-3">
          {clientTickets.map((ticket) => (
            <Link
              key={ticket.id}
              href={`/portal/solicitacoes/${ticket.id}`}
              className="block p-4 bg-brand-cream dark:bg-slate-700 rounded-lg hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-brand-brown dark:text-white">
                    {ticket.service}
                  </h3>
                  <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-1">
                    {new Date(ticket.date).toLocaleDateString(''pt-BR'')}
                  </p>
                </div>
                <div className="text-right">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${ ticket.status === ''em_andamento'' ? ''bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'' : ''bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200''}`}>
                    {statusLabels[ticket.status]}
                  </span>
                  <p className="text-sm font-bold text-brand-green mt-2">
                    {ticket.value}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-brand-green dark:bg-brand-green dark:bg-opacity-20 text-white rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-3">Precisa de um novo serviço?</h2>
        <p className="mb-6 text-brand-cream dark:text-slate-300">
          Envie uma nova solicitação e entraremos em contato em breve
        </p>
        <Link
          href="/portal/solicitacoes/nova"
          className="inline-block px-8 py-3 bg-white text-brand-green rounded-lg font-semibold hover:opacity-90 transition"
        >
          Criar Solicitação
        </Link>
      </div>
    </div>
  );
}
