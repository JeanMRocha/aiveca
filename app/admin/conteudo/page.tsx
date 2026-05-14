import Link from 'next/link';
import { Plus, Edit2, Trash2, PlayCircle } from 'lucide-react';

const educationalContent = [
  {
    id: '1',
    title: 'Como Solicitar Crédito PRONAF - Passo a Passo',
    type: 'Vídeo',
    status: 'publicado',
    views: 542,
    date: '2024-03-10',
    duration: '12:45',
  },
  {
    id: '2',
    title: 'Documentação Agrícola: Guia Prático',
    type: 'Artigo',
    status: 'publicado',
    views: 234,
    date: '2024-02-28',
    duration: '—',
  },
  {
    id: '3',
    title: 'Conservação de Solo para Pequenas Propriedades',
    type: 'Vídeo',
    status: 'rascunho',
    views: 0,
    date: '2024-02-15',
    duration: '18:30',
  },
];

export const metadata = {
  title: 'Conteúdo Educacional - Admin AIVECA',
};

export default function EducationalContentPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-col md:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-brown dark:text-white">
            Conteúdo Educacional
          </h1>
          <p className="text-brand-brown-light dark:text-slate-400 mt-1">
            Total de {educationalContent.length} materiais
          </p>
        </div>
        <Link
          href="/admin/conteudo/novo"
          className="flex items-center gap-2 px-6 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition"
        >
          <Plus className="w-5 h-5" />
          Novo Material
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-4 border-b border-brand-cream dark:border-slate-700">
        <button className="px-4 py-3 font-semibold text-brand-green border-b-2 border-brand-green">
          Todos
        </button>
        <button className="px-4 py-3 font-semibold text-brand-brown-light dark:text-slate-400 hover:text-brand-brown dark:hover:text-white">
          Vídeos
        </button>
        <button className="px-4 py-3 font-semibold text-brand-brown-light dark:text-slate-400 hover:text-brand-brown dark:hover:text-white">
          Artigos
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-brand-cream dark:border-slate-700 bg-brand-cream dark:bg-slate-700">
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Título
                </th>
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Tipo
                </th>
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Status
                </th>
                <th className="text-center py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Duração
                </th>
                <th className="text-center py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Visualizações
                </th>
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Data
                </th>
                <th className="text-center py-4 px-6"></th>
              </tr>
            </thead>
            <tbody>
              {educationalContent.map((content) => (
                <tr
                  key={content.id}
                  className="border-b border-brand-cream dark:border-slate-700 hover:bg-brand-cream dark:hover:bg-slate-700 transition"
                >
                  <td className="py-4 px-6 text-brand-brown dark:text-white font-medium">
                    <div className="flex items-center gap-2">
                      {content.type === 'Vídeo' && (
                        <PlayCircle className="w-5 h-5 text-brand-green flex-shrink-0" />
                      )}
                      <p>{content.title}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-brand-brown dark:text-slate-300 text-sm">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      content.type === 'Vídeo'
                        ? 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200'
                        : 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                    }`}>
                      {content.type}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        content.status === 'publicado'
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                      }`}
                    >
                      {content.status === 'publicado' ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center text-brand-brown-light dark:text-slate-400 text-xs">
                    {content.duration}
                  </td>
                  <td className="py-4 px-6 text-center text-brand-brown dark:text-slate-300 font-medium">
                    {content.views}
                  </td>
                  <td className="py-4 px-6 text-brand-brown-light dark:text-slate-400 text-xs">
                    {new Date(content.date).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        href={`/admin/conteudo/${content.id}`}
                        className="p-2 text-brand-green hover:bg-brand-cream dark:hover:bg-slate-700 rounded-lg transition"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Link>
                      <button className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
