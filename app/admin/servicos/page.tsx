import Link from 'next/link';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const services = [
  {
    id: '1',
    name: 'Crédito Rural PRONAF',
    category: 'Crédito Rural',
    price: '3.500',
    deadline: '30 dias',
    active: true,
  },
  {
    id: '2',
    name: 'Regularização CAR',
    category: 'Documentação',
    price: '2.000',
    deadline: '45 dias',
    active: true,
  },
  {
    id: '3',
    name: 'Consultoria Técnica',
    category: 'Consultoria',
    price: '1.500',
    deadline: '1 semana',
    active: true,
  },
  {
    id: '4',
    name: 'ART CREA',
    category: 'Documentação',
    price: '2.500',
    deadline: '15 dias',
    active: true,
  },
  {
    id: '5',
    name: 'Crédito Rural Custeio',
    category: 'Crédito Rural',
    price: '5.000',
    deadline: '60 dias',
    active: true,
  },
  {
    id: '6',
    name: 'Georreferenciamento',
    category: 'Documentação',
    price: '3.000',
    deadline: '20 dias',
    active: false,
  },
];

export const metadata = {
  title: 'Gerenciamento de Serviços - Admin AIVECA',
};

export default function ServicesPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-col md:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-brown dark:text-white">Serviços</h1>
          <p className="text-brand-brown-light dark:text-slate-400 mt-1">
            Total de {services.length} serviços cadastrados
          </p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition">
          <Plus className="w-5 h-5" />
          Novo Serviço
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white dark:bg-slate-800 rounded-lg p-6 hover:shadow-lg transition"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-bold text-brand-brown dark:text-white">
                    {service.name}
                  </h3>
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded ${
                      service.active
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {service.active ? 'Ativo' : 'Inativo'}
                  </span>
                </div>
                <p className="text-sm text-brand-brown-light dark:text-slate-400">
                  {service.category}
                </p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-brand-green hover:bg-brand-cream dark:hover:bg-slate-700 rounded-lg transition">
                  <Edit2 className="w-5 h-5" />
                </button>
                <button className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brand-cream dark:border-slate-700">
              <div>
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Preço
                </p>
                <p className="text-xl font-bold text-brand-green mt-1">
                  R$ {service.price}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                  Prazo
                </p>
                <p className="text-lg font-bold text-brand-brown dark:text-white mt-1">
                  {service.deadline}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
