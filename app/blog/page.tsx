import Link from 'next/link';
import { Search } from 'lucide-react';

const posts = [
  {
    id: '1',
    slug: 'como-acessar-credito-rural',
    title: 'Como Acessar Crédito Rural em 5 Passos',
    excerpt: 'Guia completo sobre os tipos de crédito rural disponíveis e como solicitar junto às instituições financeiras.',
    category: 'Crédito Rural',
    date: '2024-03-15',
    image: '🏦',
  },
  {
    id: '2',
    slug: 'importancia-documentacao-propriedade',
    title: 'A Importância da Documentação Correta da Propriedade',
    excerpt: 'Saiba por que manter a documentação em dia é fundamental para operações rurais seguras e legalizadas.',
    category: 'Documentação',
    date: '2024-03-10',
    image: '📋',
  },
  {
    id: '3',
    slug: 'sustentabilidade-agricultura-moderna',
    title: 'Sustentabilidade na Agricultura Moderna',
    excerpt: 'Conheça práticas sustentáveis que aumentam a produtividade sem prejudicar o meio ambiente.',
    category: 'Consultoria',
    date: '2024-03-05',
    image: '🌱',
  },
  {
    id: '4',
    slug: 'pronaf-tudo-que-voce-precisa-saber',
    title: 'PRONAF: Tudo que Você Precisa Saber',
    excerpt: 'Entenda os diferentes programas do PRONAF e qual é o mais adequado para sua propriedade.',
    category: 'Crédito Rural',
    date: '2024-02-28',
    image: '💰',
  },
];

export const metadata = {
  title: 'Blog - AIVECA Consultoria Agronômica',
  description: 'Artigos e dicas sobre crédito rural, documentação agrícola e consultoria agronômica.',
};

export default function BlogPage() {
  return (
    <div className="flex flex-col gap-12">
      {/* Header */}
      <section className="bg-brand-brown dark:bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Blog</h1>
          <p className="text-brand-cream dark:text-slate-300 text-lg">
            Dicas, artigos e conteúdo educativo sobre agronomia e consultoria rural
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="relative">
          <Search className="absolute left-4 top-3 text-brand-brown dark:text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar artigos..."
            className="w-full pl-12 pr-4 py-3 border-2 border-brand-cream dark:border-slate-600 bg-brand-cream dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
          />
        </div>
      </section>

      {/* Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <article className="h-full bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition cursor-pointer">
                <div className="h-48 bg-brand-cream dark:bg-slate-700 flex items-center justify-center text-6xl">
                  {post.image}
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-semibold px-3 py-1 bg-brand-green bg-opacity-20 text-brand-green rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-brand-brown-light dark:text-slate-400">
                      {new Date(post.date).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-brand-brown dark:text-white mb-2 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-brand-brown-light dark:text-slate-400 text-sm line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 text-brand-green font-semibold text-sm">
                    Leia mais →
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-green dark:bg-brand-green dark:bg-opacity-20 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Quer aprender mais?</h2>
          <Link
            href="/educacional"
            className="px-8 py-3 bg-white text-brand-green rounded-lg font-medium hover:bg-opacity-90 transition"
          >
            Acesse Nosso Conteúdo Educacional
          </Link>
        </div>
      </section>
    </div>
  );
}
