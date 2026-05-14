import Link from 'next/link';
import { Plus, Edit2, Trash2, Eye, EyeOff } from 'lucide-react';

const posts = [
  {
    id: '1',
    title: 'Como Acessar Crédito Rural em 5 Passos',
    category: 'Crédito Rural',
    status: 'publicado',
    views: 234,
    date: '2024-03-15',
  },
  {
    id: '2',
    title: 'A Importância da Documentação Correta da Propriedade',
    category: 'Documentação',
    status: 'publicado',
    views: 156,
    date: '2024-03-10',
  },
  {
    id: '3',
    title: 'Sustentabilidade na Agricultura Moderna',
    category: 'Consultoria',
    status: 'publicado',
    views: 89,
    date: '2024-03-05',
  },
  {
    id: '4',
    title: 'PRONAF: Tudo que Você Precisa Saber',
    category: 'Crédito Rural',
    status: 'rascunho',
    views: 0,
    date: '2024-02-28',
  },
];

export const metadata = {
  title: 'Gerenciamento de Blog - Admin AIVECA',
};

export default function BlogPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-col md:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-brown dark:text-white">Blog</h1>
          <p className="text-brand-brown-light dark:text-slate-400 mt-1">
            Total de {posts.length} artigos
          </p>
        </div>
        <Link
          href="/admin/blog/novo"
          className="flex items-center gap-2 px-6 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition"
        >
          <Plus className="w-5 h-5" />
          Novo Artigo
        </Link>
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
                  Categoria
                </th>
                <th className="text-left py-4 px-6 font-semibold text-brand-brown dark:text-slate-300">
                  Status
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
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="border-b border-brand-cream dark:border-slate-700 hover:bg-brand-cream dark:hover:bg-slate-700 transition"
                >
                  <td className="py-4 px-6 text-brand-brown dark:text-white font-medium">
                    <div>
                      <p className="font-semibold">{post.title}</p>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-brand-brown dark:text-slate-300 text-sm">
                    {post.category}
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        post.status === 'publicado'
                          ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                          : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                      }`}
                    >
                      {post.status === 'publicado' ? 'Publicado' : 'Rascunho'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center text-brand-brown dark:text-slate-300">
                    <div className="flex items-center justify-center gap-1">
                      {post.status === 'publicado' ? (
                        <>
                          <Eye className="w-4 h-4" />
                          {post.views}
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-4 h-4" />
                          —
                        </>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-brand-brown-light dark:text-slate-400 text-xs">
                    {new Date(post.date).toLocaleDateString('pt-BR')}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Link
                        href={`/admin/blog/${post.id}`}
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
