import { Save, MapPin, Phone, Mail } from ''lucide-react'';

export const metadata = {
  title: ''Meu Perfil - Portal AIVECA'',
};

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-brand-brown dark:text-white">
          Meu Perfil
        </h1>
        <p className="text-brand-brown-light dark:text-slate-400 mt-1">
          Gerencie suas informações pessoais
        </p>
      </div>

      {/* Profile Form */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-8 space-y-6">
        {/* Personal Info */}
        <div>
          <h2 className="text-xl font-bold text-brand-brown dark:text-white mb-4">
            Informações Pessoais
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                Nome Completo
              </span>
              <input
                type="text"
                defaultValue="João Silva"
                className="w-full mt-2 px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                CPF
              </span>
              <input
                type="text"
                defaultValue="123.456.789-00"
                className="w-full mt-2 px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
              />
            </label>
          </div>
        </div>

        <hr className="border-brand-cream dark:border-slate-700" />

        {/* Contact */}
        <div>
          <h2 className="text-xl font-bold text-brand-brown dark:text-white mb-4">
            Contato
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="block">
              <span className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </span>
              <input
                type="email"
                defaultValue="joao.silva@email.com"
                className="w-full mt-2 px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Telefone
              </span>
              <input
                type="tel"
                defaultValue="(11) 98765-4321"
                className="w-full mt-2 px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
              />
            </label>
          </div>
        </div>

        <hr className="border-brand-cream dark:border-slate-700" />

        {/* Property */}
        <div>
          <h2 className="text-xl font-bold text-brand-brown dark:text-white mb-4">
            Propriedade
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <label className="block">
              <span className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
                Nome da Propriedade
              </span>
              <input
                type="text"
                defaultValue="Fazenda Santo Antônio"
                className="w-full mt-2 px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
              />
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Localização
              </span>
              <input
                type="text"
                defaultValue="Jaguariúna - SP"
                className="w-full mt-2 px-4 py-2 border-2 border-brand-cream dark:border-slate-600 bg-white dark:bg-slate-800 text-brand-brown dark:text-white rounded-lg focus:outline-none focus:border-brand-green"
              />
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-6 py-3 bg-brand-green text-white rounded-lg font-semibold hover:opacity-90 transition">
            <Save className="w-5 h-5" />
            Salvar Alterações
          </button>
          <button className="px-6 py-3 border-2 border-brand-cream dark:border-slate-600 text-brand-brown dark:text-white rounded-lg font-semibold hover:bg-brand-cream dark:hover:bg-slate-700 transition">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
