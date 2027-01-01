import type { Metadata } from "next";
import Link from 'next/link';
import { Sprout, FileText, TrendingUp, Users } from 'lucide-react';

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  const services = [
    {
      icon: TrendingUp,
      title: 'Crédito Rural',
      description: 'Elaboração de projetos para financiamento agrícola via Sicoob',
    },
    {
      icon: FileText,
      title: 'Despachante Agrícola',
      description: 'CAR, ITR, CCIR, NIRF e documentos rurais',
    },
    {
      icon: Sprout,
      title: 'Anotações Técnicas',
      description: 'ART CREA, laudos técnicos e ATER',
    },
    {
      icon: Users,
      title: 'Consultoria Técnica',
      description: 'Visitas técnicas, manejo e planejamento de propriedade',
    },
  ];

  return (
    <div className="flex flex-col gap-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-brown to-brand-brown-light dark:from-slate-900 dark:to-slate-800 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6 text-white">Consultoria Agronômica Especializada</h1>
          <p className="text-xl text-brand-cream dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            Jean e Maysa — Engenheiros Agrônomos com expertise em crédito rural, documentação agrícola e consultoria técnica.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/servicos"
              className="px-8 py-3 bg-brand-green text-white rounded-lg font-medium hover:bg-opacity-90 transition"
            >
              Nossos Serviços
            </Link>
            <Link
              href="/contato"
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-brand-brown transition"
            >
              Entre em Contato
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-4xl font-bold text-brand-brown dark:text-brand-cream text-center mb-12">Serviços</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={idx}
                className="p-6 bg-white dark:bg-slate-800 border-l-4 border-brand-green rounded-lg shadow-sm hover:shadow-md transition"
              >
                <Icon className="w-8 h-8 text-brand-green mb-4" />
                <h3 className="text-lg font-semibold text-brand-brown dark:text-white mb-2">{service.title}</h3>
                <p className="text-brand-brown-light dark:text-slate-400 text-sm">{service.description}</p>
              </div>
            );
          })}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/servicos"
            className="inline-block px-6 py-3 bg-brand-green text-white rounded-lg font-medium hover:bg-opacity-90 transition"
          >
            Ver Todos os Serviços
          </Link>
        </div>
      </section>

      {/* About Preview */}
      <section className="bg-brand-cream dark:bg-slate-800 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-brand-brown dark:text-white text-center mb-8">Sobre Nós</h2>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-brand-brown dark:text-slate-300 mb-6 text-lg">
              AIVECA é uma consultoria especializada em agronomia, fundada por Jean e Maysa, Engenheiros Agrônomos com experiência em:
            </p>
            <ul className="text-left space-y-3 mb-8 text-brand-brown dark:text-slate-300">
              <li className="flex items-start gap-3">
                <span className="text-brand-green font-bold">✓</span>
                <span>Elaboração de projetos de crédito rural para Sicoob</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-green font-bold">✓</span>
                <span>Despachante agrícola — gestão de documentação rural</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-green font-bold">✓</span>
                <span>Assessoria técnica em propriedades agrícolas</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-green font-bold">✓</span>
                <span>Conteúdo educativo em agronomia e legislação rural</span>
              </li>
            </ul>
            <Link
              href="/sobre"
              className="inline-block px-6 py-3 bg-brand-brown text-white rounded-lg font-medium hover:bg-opacity-90 transition"
            >
              Saiba Mais
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-brand-green dark:bg-brand-green dark:bg-opacity-20 text-white dark:text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Pronto para começar?</h2>
          <p className="text-xl mb-8 opacity-90 dark:opacity-80">
            Abra sua conta e solicite um de nossos serviços hoje mesmo
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/cadastro"
              className="px-8 py-3 bg-white text-brand-green rounded-lg font-medium hover:bg-opacity-90 transition"
            >
              Criar Conta
            </Link>
            <Link
              href="/contato"
              className="px-8 py-3 border-2 border-white rounded-lg font-medium hover:bg-white hover:text-brand-green transition"
            >
              Falar com a Gente
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
