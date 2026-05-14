import { Search, Mail, Phone, MapPin } from 'lucide-react';

const clients = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao.silva@email.com',
    phone: '(11) 98765-4321',
    city: 'Jaguariúna - SP',
    property: 'Fazenda Santo Antônio',
    tickets: 2,
    totalValue: 'R$ 5.500',
    joinDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria.santos@email.com',
    phone: '(11) 91234-5678',
    city: 'Mogi Cruzes - SP',
    property: 'Sítio das Flores',
    tickets: 1,
    totalValue: 'R$ 2.000',
    joinDate: '2024-02-10',
  },
  {
    id: '3',
    name: 'Pedro Costa',
    email: 'pedro.costa@email.com',
    phone: '(21) 99876-5432',
    city: 'Vassouras - RJ',
    property: 'Fazenda do Vale',
    tickets: 3,
    totalValue: 'R$ 8.500',
    joinDate: '2024-01-20',
  },
  {
    id: '4',
    name: 'Ana Oliveira',
    email: 'ana.oliveira@email.com',
    phone: '(31) 98765-4321',
    city: 'Sete Lagoas - MG',
    property: 'Propriedade Oliveira',
    tickets: 5,
    totalValue: 'R$ 14.000',
    joinDate: '2023-11-05',
  },
  {
    id: '5',
    name: 'Carlos Mendez',
    email: 'carlos.mendez@email.com',
    phone: '(47) 99876-5432',
    city: 'Santa Catarina - SC',
    property: 'Fazenda Modelo',
    tickets: 1,
    totalValue: 'R$ 5.000',
    joinDate: '2024-03-01',
  },
];

export const metadata = {
  title: 'Gerenciamento de Clientes - Admin AIVECA',
};

export default function ClientsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-brand-brown dark:text-white">Clientes</h1>
        <p className="text-brand-brown-light dark:text-slate-400 mt-1">
          Total de {clients.length} clientes cadastrados
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-3 text-brand-brown-light dark:text-slate-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Buscar por nome ou email..."
          className="w-full pl-12 pr-4 py-3 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
        />
      </div>

      {/* Clients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clients.map((client) => (
          <div
            key={client.id}
            className="bg-white dark:bg-slate-800 rounded-lg p-6 hover:shadow-lg transition"
          >
            {/* Header */}
            <div className="mb-4">
              <h3 className="text-lg font-bold text-brand-brown dark:text-white mb-1">
                {client.name}
              </h3>
              <p className="text-sm text-brand-brown-light dark:text-slate-400">
                {client.property}
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-2 mb-4 pb-4 border-b border-brand-cream dark:border-slate-700">
              <div className="flex items-center gap-3 text-sm text-brand-brown dark:text-slate-300">
                <Mail className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>{client.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-brand-brown dark:text-slate-300">
                <Phone className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>{client.phone}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-brand-brown dark:text-slate-300">
                <MapPin className="w-4 h-4 text-brand-green flex-shrink-0" />
                <span>{client.city}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Tickets
                </p>
                <p className="text-2xl font-bold text-brand-brown dark:text-white mt-1">
                  {client.tickets}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Total
                </p>
                <p className="text-xl font-bold text-brand-green mt-1">
                  {client.totalValue}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Desde
                </p>
                <p className="text-sm font-bold text-brand-brown dark:text-white mt-1">
                  {new Date(client.joinDate).toLocaleDateString('pt-BR', {
                    month: 'short',
                    year: 'numeric',
                  })}
                </p>
              </div>
            </div>

            {/* Action */}
            <button className="w-full px-4 py-2 bg-brand-green text-white rounded-lg font-medium hover:opacity-90 transition">
              Ver Detalhes
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
