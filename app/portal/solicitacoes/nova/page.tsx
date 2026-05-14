''use client'';

import { useState } from ''react'';
import Link from ''next/link'';
import { useRouter } from ''next/navigation'';
import { createClient } from ''@/lib/supabase/client'';
import { ArrowLeft, Send } from ''lucide-react'';

const services = [
  { value: ''credito_pronaf'', label: ''Crédito Rural PRONAF'', category: ''Crédito Rural'' },
  { value: ''credito_custeio'', label: ''Crédito Rural Custeio'', category: ''Crédito Rural'' },
  { value: ''regularizacao_car'', label: ''Regularização CAR'', category: ''Documentação'' },
  { value: ''art_crea'', label: ''ART CREA'', category: ''Documentação'' },
  { value: ''consultoria'', label: ''Consultoria Técnica'', category: ''Consultoria'' },
  { value: ''georreferenciamento'', label: ''Georreferenciamento'', category: ''Documentação'' },
];

export const metadata = {
  title: ''Nova Solicitação - Portal AIVECA'',
};

export default function NovasolicitacaoPage() {
  const [formData, setFormData] = useState({
    service: '''',
    title: '''',
    description: '''',
  });
  const [error, setError] = useState('''');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('''');

    if (!formData.service || !formData.title) {
      setError(''Por favor, preencha os campos obrigatórios'');
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      if (userError || !user) throw new Error(''Usuário não autenticado'');

      // Create ticket
      const { data, error: createError } = await supabase
        .from(''tickets'')
        .insert([
          {
            client_id: user.id,
            title: formData.title,
            description: formData.description,
            status: ''pendente'',
            priority: ''normal'',
          },
        ])
        .select()
        .single();

      if (createError) throw createError;

      // Redirect to ticket detail
      router.push(`/portal/solicitacoes/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : ''Erro ao criar solicitação'');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/portal/solicitacoes"
          className="flex items-center gap-2 text-brand-green font-semibold hover:opacity-80 transition"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </Link>
        <h1 className="text-3xl font-bold text-brand-brown dark:text-white">
          Nova Solicitação
        </h1>
      </div>

      {/* Form */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-200 rounded">
              {error}
            </div>
          )}

          {/* Service Selection */}
          <div>
            <label className="block text-sm font-semibold text-brand-brown dark:text-white mb-3">
              Qual serviço você precisa?
            </label>
            <div className="space-y-2">
              {services.map((service) => (
                <label
                  key={service.value}
                  className="flex items-center p-4 border-2 border-brand-cream dark:border-slate-600 rounded-lg cursor-pointer hover:border-brand-green transition"
                >
                  <input
                    type="radio"
                    name="service"
                    value={service.value}
                    checked={formData.service === service.value}
                    onChange={handleChange}
                    className="w-4 h-4 text-brand-green"
                  />
                  <div className="ml-4 flex-1">
                    <p className="font-semibold text-brand-brown dark:text-white">
                      {service.label}
                    </p>
                    <p className="text-xs text-brand-brown-light dark:text-slate-400">
                      {service.category}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <hr className="border-brand-cream dark:border-slate-700" />

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-brand-brown dark:text-white mb-2">
              Título da Solicitação *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Ex: Solicitação de Crédito PRONAF para plantio"
              required
              className="w-full px-4 py-3 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-brand-brown dark:text-white mb-2">
              Descrição Detalhada
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Descreva sua solicitação de forma detalhada. Inclua informações relevantes para que possamos entender melhor sua necessidade..."
              rows={6}
              className="w-full px-4 py-3 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green resize-none"
            />
          </div>

          <hr className="border-brand-cream dark:border-slate-700" />

          {/* Info Box */}
          <div className="p-4 bg-brand-cream dark:bg-slate-700 rounded-lg">
            <p className="text-sm text-brand-brown dark:text-slate-300">
              <strong>Próximos passos:</strong> Após enviar sua solicitação, entraremos em contato em breve para discutir os detalhes e solicitar documentação se necessário.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
              {loading ? ''Enviando...'' : ''Enviar Solicitação''}
            </button>
            <Link
              href="/portal/solicitacoes"
              className="flex-1 px-6 py-3 border-2 border-brand-cream dark:border-slate-600 text-brand-brown dark:text-white rounded-lg font-semibold hover:bg-brand-cream dark:hover:bg-slate-700 transition text-center"
            >
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
