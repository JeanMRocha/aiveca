import Link from 'next/link';
import { ArrowLeft, Save, Eye } from 'lucide-react';

export const metadata = {
  title: 'Novo Artigo - Admin AIVECA',
};

export default function NewBlogPostPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/blog"
          className="flex items-center gap-2 text-brand-green font-semibold hover:opacity-80 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </Link>
        <h1 className="text-3xl font-bold text-brand-brown dark:text-white">Novo Artigo</h1>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <label className="block mb-3">
              <span className="text-sm font-semibold text-brand-brown dark:text-slate-300 uppercase">
                Título do Artigo
              </span>
              <input
                type="text"
                placeholder="Como Acessar Crédito Rural..."
                className="w-full mt-2 px-4 py-3 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
              />
            </label>
          </div>

          {/* Slug */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <label className="block mb-3">
              <span className="text-sm font-semibold text-brand-brown dark:text-slate-300 uppercase">
                URL (Slug)
              </span>
              <input
                type="text"
                placeholder="como-acessar-credito-rural"
                className="w-full mt-2 px-4 py-3 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green text-sm"
              />
              <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-2">
                Gerado automaticamente a partir do título
              </p>
            </label>
          </div>

          {/* Excerpt */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <label className="block mb-3">
              <span className="text-sm font-semibold text-brand-brown dark:text-slate-300 uppercase">
                Resumo (Excerpt)
              </span>
              <textarea
                placeholder="Um breve resumo do artigo para exibição em listas..."
                className="w-full mt-2 px-4 py-3 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green resize-none"
                rows={3}
              />
              <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-2">
                0 / 160 caracteres
              </p>
            </label>
          </div>

          {/* Content */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <label className="block mb-3">
              <span className="text-sm font-semibold text-brand-brown dark:text-slate-300 uppercase">
                Conteúdo
              </span>
              <textarea
                placeholder="# Título

Escreva o conteúdo em Markdown...

## Seção 1
Seu texto aqui...

- Ponto 1
- Ponto 2"
                className="w-full mt-2 px-4 py-3 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green resize-none font-mono text-sm"
                rows={12}
              />
              <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-2">
                Suporta Markdown. Use # para títulos, ## para subtítulos, etc.
              </p>
            </label>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Actions */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6 space-y-3">
            <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition">
              <Save className="w-5 h-5" />
              Publicar
            </button>
            <button className="w-full flex items-center justify-center gap-2 px-6 py-3 border-2 border-brand-cream dark:border-slate-600 text-brand-brown dark:text-white rounded-lg font-semibold hover:bg-brand-cream dark:hover:bg-slate-700 transition">
              <Eye className="w-5 h-5" />
              Salvar como Rascunho
            </button>
            <Link
              href="/admin/blog"
              className="block text-center px-6 py-3 border-2 border-red-500 text-red-500 rounded-lg font-semibold hover:bg-red-50 dark:hover:bg-red-900 transition"
            >
              Cancelar
            </Link>
          </div>

          {/* Category */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <label className="block">
              <span className="text-sm font-semibold text-brand-brown dark:text-slate-300 uppercase">
                Categoria
              </span>
              <select className="w-full mt-2 px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green">
                <option value="">Selecione...</option>
                <option value="credito">Crédito Rural</option>
                <option value="documentacao">Documentação</option>
                <option value="consultoria">Consultoria</option>
                <option value="sustentabilidade">Sustentabilidade</option>
              </select>
            </label>
          </div>

          {/* Image */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <label className="block">
              <span className="text-sm font-semibold text-brand-brown dark:text-slate-300 uppercase mb-3 block">
                Imagem de Capa
              </span>
              <div className="border-2 border-dashed border-brand-cream dark:border-slate-600 rounded-lg p-6 text-center cursor-pointer hover:border-brand-green transition">
                <p className="text-sm text-brand-brown-light dark:text-slate-400">
                  Clique para selecionar ou arraste a imagem
                </p>
                <input type="file" hidden accept="image/*" />
              </div>
            </label>
          </div>

          {/* Video */}
          <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
            <label className="block">
              <span className="text-sm font-semibold text-brand-brown dark:text-slate-300 uppercase">
                URL do Vídeo (YouTube)
              </span>
              <input
                type="text"
                placeholder="https://youtube.com/watch?v=..."
                className="w-full mt-2 px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green text-sm"
              />
              <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-2">
                Opcional. Para conteúdo educacional
              </p>
            </label>
          </div>

          {/* SEO */}
          <div className="bg-brand-cream dark:bg-slate-700 rounded-lg p-6">
            <h3 className="text-sm font-semibold text-brand-brown dark:text-white uppercase mb-3">
              SEO
            </h3>
            <label className="block mb-3">
              <span className="text-xs font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                Meta Descrição
              </span>
              <textarea
                placeholder="Descrição para mecanismos de busca..."
                className="w-full mt-2 px-3 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green resize-none text-sm"
                rows={3}
              />
              <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-1">
                0 / 160 caracteres
              </p>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
