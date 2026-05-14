import Link from 'next/link';
import { formatCurrency } from '@/lib/utils';

export default function ServicosPage() {
  const services = [
    {
      id: 'credito-rural',
      name: 'Crédito Rural',
      category: 'credito_rural',
      description: 'Elaboração completa de projetos para financiamento agrícola',
      longDescription: 'Preparamos projetos técnico-econômicos para Sicoob, incluindo análise de viabilidade, custeio, investimento e demais modalidades de crédito rural.',
      price: 1500,
      deadline: 15,
      features: [
        'Análise de viabilidade econômica',
        'Projeto técnico completo',
        'Documentação para Sicoob',
        'Acompanhamento do processo',
      ],
    },
    {
      id: 'despachante',
      name: 'Despachante Agrícola',
      category: 'despachante',
      description: 'Gestão de documentação rural e registros agrícolas',
      longDescription: 'Realizamos procedimentos como CAR, ITR, CCIR, NIRF e demais documentos necessários para regularização e operação da propriedade agrícola.',
      price: 800,
      deadline: 20,
      features: [
        'CAR — Cadastro Ambiental Rural',
        'ITR — Imposto sobre a Propriedade Rural',
        'CCIR — Comprovante de Cadastro',
        'NIRF e demais documentos',
      ],
    },
    {
      id: 'anotacoes-tecnicas',
      name: 'Anotações Técnicas',
      category: 'art',
      description: 'Laudos técnicos e Anotações de Responsabilidade Técnica',
      longDescription: 'Emitimos ART (Anotação de Responsabilidade Técnica) junto ao CREA, laudos técnicos especializados e pareceres agrícolas.',
      price: 600,
      deadline: 10,
      features: [
        'ART CREA',
        'Laudo Técnico especializado',
        'Parecer agronômico',
        'Documentação técnica completa',
      ],
    },
    {
      id: 'consultoria',
      name: 'Consultoria Técnica',
      category: 'consultoria',
      description: 'Assessoria contínua em agronomia e manejo de propriedade',
      longDescription: 'Realizamos visitas técnicas, diagnósticos agrícolas, planejamento de produção e assessoria especializada em culturas e pecuária.',
      price: 1200,
      deadline: 30,
      features: [
        'Visitas técnicas à propriedade',
        'Diagnóstico agrícola',
        'Plano de manejo',
        'Assessoria contínua',
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-12">
      {/* Header */}
      <section className="bg-brand-brown text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Nossos Serviços</h1>
          <p className="text-brand-cream text-lg max-w-2xl">
            Soluções completas em consultoria agronômica, crédito rural e documentação agrícola
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="border border-brand-cream dark:border-slate-700 rounded-lg p-8 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition"
            >
              <h2 className="text-2xl font-bold text-brand-brown dark:text-white mb-2">{service.name}</h2>
              <p className="text-brand-brown-light dark:text-slate-400 text-sm mb-4">{service.category}</p>
              <p className="text-brand-brown dark:text-slate-300 mb-6">{service.longDescription}</p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-brand-brown dark:text-slate-300">
                    <span className="text-brand-green font-bold">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Details */}
              <div className="border-t border-brand-cream dark:border-slate-700 pt-4 mb-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-sm text-brand-brown-light dark:text-slate-400">Valor</p>
                    <p className="text-xl font-bold text-brand-green">
                      {formatCurrency(service.price)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-brand-brown-light dark:text-slate-400">Prazo</p>
                    <p className="text-xl font-bold text-brand-brown dark:text-white">{service.deadline} dias</p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Link
                href="/cadastro"
                className="block text-center px-4 py-2 bg-brand-green text-white rounded font-medium hover:bg-opacity-90 transition"
              >
                Solicitar Serviço
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-brand-cream dark:bg-slate-800 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-brown dark:text-white text-center mb-8">Dúvidas Frequentes</h2>

          <div className="space-y-4">
            <details className="border border-brand-brown dark:border-slate-700 rounded-lg p-4 cursor-pointer">
              <summary className="font-semibold text-brand-brown dark:text-white">Como funciona o processo?</summary>
              <p className="mt-3 text-brand-brown-light dark:text-slate-400">
                Após criar sua conta, você preenche um formulário com informações sobre sua propriedade e demanda. Jean ou Maysa entrará em contato para detalhar o escopo. Após acordo, é feita a solicitação e o acompanhamento até a conclusão.
              </p>
            </details>

            <details className="border border-brand-brown dark:border-slate-700 rounded-lg p-4 cursor-pointer">
              <summary className="font-semibold text-brand-brown dark:text-white">Qual é o prazo médio?</summary>
              <p className="mt-3 text-brand-brown-light dark:text-slate-400">
                Os prazos variam conforme o serviço (10-30 dias conforme descrito). Pedidos urgentes podem ser acomodados sob análise.
              </p>
            </details>

            <details className="border border-brand-brown dark:border-slate-700 rounded-lg p-4 cursor-pointer">
              <summary className="font-semibold text-brand-brown dark:text-white">Como é feita a comunicação?</summary>
              <p className="mt-3 text-brand-brown-light dark:text-slate-400">
                Todo acompanhamento é feito via portal (dentro da sua conta), com mensagens diretas, upload de documentos e histórico completo da solicitação.
              </p>
            </details>

            <details className="border border-brand-brown dark:border-slate-700 rounded-lg p-4 cursor-pointer">
              <summary className="font-semibold text-brand-brown dark:text-white">Qual é a forma de pagamento?</summary>
              <p className="mt-3 text-brand-brown-light dark:text-slate-400">
                Utilizamos Mercado Pago para pagamento seguro. Você pode pagar via cartão, transferência ou outros meios disponíveis na plataforma.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-green dark:bg-brand-green dark:bg-opacity-20 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Pronto para começar?</h2>
          <Link
            href="/cadastro"
            className="inline-block px-8 py-3 bg-white text-brand-green rounded-lg font-medium hover:bg-opacity-90 transition"
          >
            Criar Conta Agora
          </Link>
        </div>
      </section>
    </div>
  );
}
