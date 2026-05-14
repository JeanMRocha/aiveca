import Link from 'next/link';
import { ArrowLeft, Send, FileText, DollarSign, Calendar } from 'lucide-react';

const ticketData = {
  id: '1',
  client: 'João Silva',
  email: 'joao.silva@email.com',
  phone: '(11) 98765-4321',
  property: 'Fazenda Santo Antônio',
  city: 'Jaguariúna - SP',
  service: 'Crédito Rural PRONAF',
  status: 'em_andamento',
  priority: 'alta',
  value: 'R$ 3.500',
  deadline: '2024-04-15',
  description: 'Solicitação para obtenção de crédito PRONAF para custeio de lavoura de milho. Proprietário já tem experiência com crédito rural e busca ampliar a produção.',
  notes: 'Pendente envio de documentação da propriedade. Cliente informou que enviará até quinta.',
  messages: [
    {
      id: '1',
      sender: 'João Silva',
      isInternal: false,
      message: 'Oi, gostaria de saber se vocês conseguem me ajudar com crédito rural.',
      date: '2024-03-18 10:30',
    },
    {
      id: '2',
      sender: 'Admin',
      isInternal: false,
      message: 'Olá João! Claro, podemos ajudar. Qual tipo de crédito você está procurando?',
      date: '2024-03-18 11:00',
    },
    {
      id: '3',
      sender: 'João Silva',
      isInternal: false,
      message: 'Quero um PRONAF para ampliar meu cultivo de milho. Tenho 10 hectares.',
      date: '2024-03-18 14:30',
    },
    {
      id: '4',
      sender: 'Admin',
      isInternal: true,
      message: 'Verificar documentação de posse da propriedade. Proprietário mencionou que enviará até quinta.',
      date: '2024-03-18 15:00',
    },
  ],
};

const statusLabels: Record<string, string> = {
  pendente: 'Pendente',
  em_analise: 'Em Análise',
  em_andamento: 'Em Andamento',
  aguardando_documentos: 'Aguardando Documentos',
  concluido: 'Concluído',
  cancelado: 'Cancelado',
};

export const metadata = {
  title: `Ticket #${ticketData.id} - Admin AIVECA`,
};

export default function TicketDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/tickets"
          className="flex items-center gap-2 text-brand-green font-semibold hover:opacity-80 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-brand-brown dark:text-white">
            Ticket #{params.id}
          </h1>
          <p className="text-brand-brown-light dark:text-slate-400 mt-1">
            {ticketData.service}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Client Info */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-bold text-brand-brown dark:text-white mb-4">
              Informações do Cliente
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Nome
                </p>
                <p className="text-lg font-semibold text-brand-brown dark:text-white mt-1">
                  {ticketData.client}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Email
                </p>
                <p className="text-lg font-semibold text-brand-brown dark:text-white mt-1">
                  {ticketData.email}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Telefone
                </p>
                <p className="text-lg font-semibold text-brand-brown dark:text-white mt-1">
                  {ticketData.phone}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Propriedade
                </p>
                <p className="text-lg font-semibold text-brand-brown dark:text-white mt-1">
                  {ticketData.property}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Localização
                </p>
                <p className="text-lg font-semibold text-brand-brown dark:text-white mt-1">
                  {ticketData.city}
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-bold text-brand-brown dark:text-white mb-4">
              Descrição da Solicitação
            </h2>
            <p className="text-brand-brown dark:text-slate-300 leading-relaxed">
              {ticketData.description}
            </p>
          </div>

          {/* Internal Notes */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 border-2 border-brand-terracota">
            <h2 className="text-xl font-bold text-brand-brown dark:text-white mb-4 flex items-center gap-2">
              <span className="text-sm font-semibold px-2 py-1 bg-brand-terracota text-white rounded">
                INTERNO
              </span>
              Notas
            </h2>
            <p className="text-brand-brown dark:text-slate-300 leading-relaxed">
              {ticketData.notes}
            </p>
            <div className="mt-4">
              <textarea
                placeholder="Adicionar nota interna..."
                className="w-full px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green resize-none"
                rows={3}
              />
              <button className="mt-2 px-4 py-2 bg-brand-terracota text-white rounded-lg font-medium hover:opacity-90 transition">
                Salvar Nota
              </button>
            </div>
          </div>

          {/* Chat */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <h2 className="text-xl font-bold text-brand-brown dark:text-white mb-4">
              Histórico de Mensagens
            </h2>
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
              {ticketData.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-4 ${msg.sender === 'Admin' ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${
                      msg.sender === 'Admin'
                        ? 'bg-brand-green'
                        : 'bg-brand-brown'
                    }`}
                  >
                    {msg.sender.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-brand-brown dark:text-white">
                        {msg.sender}
                      </span>
                      {msg.isInternal && (
                        <span className="text-xs font-semibold px-2 py-0.5 bg-brand-terracota text-white rounded">
                          INTERNO
                        </span>
                      )}
                      <span className="text-xs text-brand-brown-light dark:text-slate-400">
                        {msg.date}
                      </span>
                    </div>
                    <p className="text-brand-brown dark:text-slate-300 bg-brand-cream dark:bg-slate-700 rounded-lg px-4 py-3">
                      {msg.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="space-y-3 pt-4 border-t border-brand-cream dark:border-slate-700">
              <textarea
                placeholder="Escrever mensagem ao cliente..."
                className="w-full px-4 py-3 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green resize-none"
                rows={3}
              />
              <div className="flex gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition">
                  <Send className="w-5 h-5" />
                  Enviar
                </button>
                <label className="flex items-center gap-2 px-4 py-3 border-2 border-brand-cream dark:border-slate-600 rounded-lg cursor-pointer hover:bg-brand-cream dark:hover:bg-slate-700 transition">
                  <FileText className="w-5 h-5 text-brand-brown dark:text-white" />
                  <input type="file" hidden />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Status Card */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <h3 className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase mb-4">
              Status
            </h3>
            <select className="w-full px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green font-semibold">
              <option value="pendente">Pendente</option>
              <option value="em_analise">Em Análise</option>
              <option value="em_andamento" selected>
                Em Andamento
              </option>
              <option value="aguardando_documentos">Aguardando Documentos</option>
              <option value="concluido">Concluído</option>
              <option value="cancelado">Cancelado</option>
            </select>
          </div>

          {/* Details */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                Prioridade
              </p>
              <p className="text-lg font-semibold text-brand-brown dark:text-white mt-1 capitalize">
                {ticketData.priority}
              </p>
            </div>
            <hr className="border-brand-cream dark:border-slate-700" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <DollarSign className="w-4 h-4 text-brand-green" />
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Valor
                </p>
              </div>
              <p className="text-lg font-semibold text-brand-brown dark:text-white">
                {ticketData.value}
              </p>
            </div>
            <hr className="border-brand-cream dark:border-slate-700" />
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4 text-brand-green" />
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Prazo
                </p>
              </div>
              <p className="text-lg font-semibold text-brand-brown dark:text-white">
                {new Date(ticketData.deadline).toLocaleDateString('pt-BR')}
              </p>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <h3 className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase mb-4">
              Documentos
            </h3>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-2 px-4 py-3 border-2 border-dashed border-brand-cream dark:border-slate-600 text-brand-green rounded-lg hover:bg-brand-cream dark:hover:bg-slate-700 transition font-semibold">
                <FileText className="w-5 h-5" />
                Adicionar documento
              </button>
            </div>
            <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-4">
              Nenhum documento adicionado ainda.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="flex-1 px-4 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition">
              Salvar
            </button>
            <button className="flex-1 px-4 py-3 border-2 border-red-500 text-red-500 rounded-lg font-semibold hover:bg-red-50 dark:hover:bg-red-900 transition">
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
