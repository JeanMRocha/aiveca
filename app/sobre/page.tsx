import Link from 'next/link';
import { Lightbulb, Award, Users, Leaf } from 'lucide-react';

export default function SobrePage() {
  return (
    <div className="flex flex-col gap-12">
      {/* Header */}
      <section className="bg-brand-brown dark:bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-white">Sobre AIVECA</h1>
          <p className="text-brand-cream dark:text-slate-300 text-lg max-w-2xl">
            Conheça a história, missão e valores por trás da consultoria
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-3xl mx-auto px-4">
        <div>
          <h2 className="text-3xl font-bold text-brand-brown dark:text-white mb-6">Quem Somos</h2>
          <p className="text-brand-brown dark:text-slate-300 mb-4 text-lg leading-relaxed">
            AIVECA é uma consultoria especializada em agronomia, fundada por <strong>Jean</strong> e <strong>Maysa</strong>, Engenheiros Agrônomos com formação sólida e experiência prática em todas as áreas da agropecuária.
          </p>
          <p className="text-brand-brown dark:text-slate-300 mb-4 text-lg leading-relaxed">
            Nasceu da necessidade de oferecer um serviço de qualidade, acessível e personalizado para pequenos e médios produtores rurais que enfrentam dificuldades em:
          </p>
          <ul className="space-y-3 mb-6 text-brand-brown dark:text-slate-300">
            <li className="flex items-start gap-3">
              <span className="text-brand-green font-bold text-xl">→</span>
              <span>Elaborar projetos para obtenção de crédito rural</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-green font-bold text-xl">→</span>
              <span>Regularizar documentação agrícola e ambiental</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-green font-bold text-xl">→</span>
              <span>Receber assessoria técnica especializada</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-green font-bold text-xl">→</span>
              <span>Acessar conteúdo educativo de qualidade em agronomia</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-cream dark:bg-slate-800 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-brown dark:text-white text-center mb-12">Nossos Valores</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <Lightbulb className="w-12 h-12 text-brand-green flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-brand-brown dark:text-white mb-2">Excelência</h3>
                <p className="text-brand-brown-light dark:text-slate-400">
                  Comprometimento com a qualidade técnica em todos os serviços entregues
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Users className="w-12 h-12 text-brand-green flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-brand-brown dark:text-white mb-2">Acessibilidade</h3>
                <p className="text-brand-brown-light dark:text-slate-400">
                  Oferecemos soluções práticas e acessíveis para agricultores de todos os portes
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Award className="w-12 h-12 text-brand-green flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-brand-brown dark:text-white mb-2">Confiabilidade</h3>
                <p className="text-brand-brown-light dark:text-slate-400">
                  Transparência e responsabilidade em cada projeto e acompanhamento
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Leaf className="w-12 h-12 text-brand-green flex-shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-brand-brown dark:text-white mb-2">Sustentabilidade</h3>
                <p className="text-brand-brown-light dark:text-slate-400">
                  Promoção de práticas agrícolas sustentáveis e responsáveis
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <h2 className="text-3xl font-bold text-brand-brown dark:text-white text-center mb-12">O Time</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="w-40 h-40 mx-auto bg-brand-cream dark:bg-slate-800 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-6xl">👨‍🌾</span>
            </div>
            <h3 className="text-xl font-bold text-brand-brown dark:text-white mb-2">Jean</h3>
            <p className="text-brand-brown-light dark:text-slate-400 mb-3">Engenheiro Agrônomo</p>
            <p className="text-brand-brown dark:text-slate-300 text-sm">
              Especialista em projetos de crédito rural e gestão agrícola sustentável
            </p>
          </div>
          <div className="text-center">
            <div className="w-40 h-40 mx-auto bg-brand-cream dark:bg-slate-800 rounded-lg mb-4 flex items-center justify-center">
              <span className="text-6xl">👩‍🌾</span>
            </div>
            <h3 className="text-xl font-bold text-brand-brown dark:text-white mb-2">Maysa</h3>
            <p className="text-brand-brown-light dark:text-slate-400 mb-3">Engenheira Agrônoma</p>
            <p className="text-brand-brown dark:text-slate-300 text-sm">
              Especialista em documentação rural, legislação agrícola e assessoria técnica
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-green dark:bg-brand-green dark:bg-opacity-20 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Quer trabalhar com a gente?</h2>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/servicos"
              className="px-8 py-3 bg-white text-brand-green rounded-lg font-medium hover:bg-opacity-90 transition"
            >
              Conheça Nossos Serviços
            </Link>
            <Link
              href="/contato"
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-brand-green transition"
            >
              Entre em Contato
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
