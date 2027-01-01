'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement email sending via API route
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="flex flex-col gap-12">
      {/* Header */}
      <section className="bg-brand-brown dark:bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 text-white">Entre em Contato</h1>
          <p className="text-brand-cream dark:text-slate-300 text-lg">
            Tire suas dúvidas ou solicite uma consultoria
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-7xl mx-auto px-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-brand-brown dark:text-white mb-6">Informações</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <Mail className="w-6 h-6 text-brand-green flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-brand-brown dark:text-white">Email</p>
                  <p className="text-brand-brown-light dark:text-slate-400">
                    <a href="mailto:contato@aiveca.com.br" className="hover:text-brand-green">
                      contato@aiveca.com.br
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="w-6 h-6 text-brand-green flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-brand-brown dark:text-white">Telefone</p>
                  <p className="text-brand-brown-light dark:text-slate-400">
                    <a href="tel:+55XXXXXXXXXX" className="hover:text-brand-green">
                      +55 (XX) XXXXX-XXXX
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-brand-green flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-brand-brown dark:text-white">Localização</p>
                  <p className="text-brand-brown-light dark:text-slate-400">
                    Atendimento remoto via portal<br />
                    Consultoria presencial conforme necessidade
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-brand-brown dark:text-white mb-6">Envie uma Mensagem</h2>
            {submitted ? (
              <div className="p-6 bg-brand-green text-white rounded-lg text-center">
                <p className="font-semibold mb-2">✓ Mensagem enviada com sucesso!</p>
                <p className="text-sm">Entraremos em contato em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                    Nome *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-brand-cream dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-brand-brown dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-green dark:focus:border-brand-green"
                    placeholder="Seu nome"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-brand-cream dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-brand-brown dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-green dark:focus:border-brand-green"
                      placeholder="seu@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-brand-cream dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-brand-brown dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-green dark:focus:border-brand-green"
                      placeholder="(XX) XXXXX-XXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                    Assunto *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-brand-cream dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-brand-brown dark:text-white focus:outline-none focus:border-brand-green dark:focus:border-brand-green"
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="servico">Informações sobre serviço</option>
                    <option value="orcamento">Solicitação de orçamento</option>
                    <option value="suporte">Suporte técnico</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                    Mensagem *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-brand-cream dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-brand-brown dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-green dark:focus:border-brand-green"
                    placeholder="Sua mensagem aqui..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-brand-green text-white rounded-lg font-medium hover:bg-opacity-90 transition"
                >
                  Enviar Mensagem
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-brand-cream dark:bg-slate-800 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-brand-brown dark:text-white text-center mb-8">Perguntas Frequentes</h2>

          <div className="space-y-4">
            <details className="border border-brand-brown dark:border-slate-700 rounded-lg p-4 cursor-pointer">
              <summary className="font-semibold text-brand-brown dark:text-white">Qual é o melhor canal para entrar em contato?</summary>
              <p className="mt-3 text-brand-brown-light dark:text-slate-400">
                Recomendamos acessar seu portal AIVECA para criar uma solicitação oficial. Assim seu pedido fica registrado e rastreado. Para dúvidas rápidas, use o formulário de contato desta página.
              </p>
            </details>

            <details className="border border-brand-brown dark:border-slate-700 rounded-lg p-4 cursor-pointer">
              <summary className="font-semibold text-brand-brown dark:text-white">Qual é o tempo de resposta?</summary>
              <p className="mt-3 text-brand-brown-light dark:text-slate-400">
                Respondemos em até 24 horas úteis via email ou portal. Para assuntos urgentes, entre em contato por telefone.
              </p>
            </details>

            <details className="border border-brand-brown dark:border-slate-700 rounded-lg p-4 cursor-pointer">
              <summary className="font-semibold text-brand-brown dark:text-white">Faz diferença ter uma conta criada para entrar em contato?</summary>
              <p className="mt-3 text-brand-brown-light dark:text-slate-400">
                Não é obrigatório criar conta para enviar uma mensagem por este formulário. Porém, com uma conta ativa, você terá acesso ao portal com histórico completo de solicitações e melhor acompanhamento.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-green dark:bg-brand-green dark:bg-opacity-20 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-white">Já é cliente?</h2>
          <p className="text-xl mb-8 opacity-90 dark:opacity-80">Acesse seu portal para criar solicitações e acompanhar projetos</p>
          <a
            href="/login"
            className="inline-block px-8 py-3 bg-white text-brand-green rounded-lg font-medium hover:bg-opacity-90 transition"
          >
            Acessar Portal
          </a>
        </div>
      </section>
    </div>
  );
}

