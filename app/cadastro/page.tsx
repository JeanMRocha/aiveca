'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function CadastroPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    passwordConfirm: '',
    full_name: '',
    phone: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validations
    if (formData.password !== formData.passwordConfirm) {
      setError('As senhas não correspondem');
      return;
    }

    if (formData.password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres');
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      // Sign up
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.full_name,
          },
        },
      });

      if (signUpError) throw signUpError;

      // The profile will be created automatically via the trigger
      // Redirect to login or portal
      router.push('/login?registered=true');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar conta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-brand-cream dark:bg-slate-950">
      <div className="w-full max-w-md">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-brand-brown dark:text-white mb-2">Cadastro</h1>
            <p className="text-brand-brown-light dark:text-slate-400">Crie sua conta AIVECA</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-200 rounded">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                Nome Completo
              </label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-brand-cream dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-brand-brown dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-green dark:focus:border-brand-green"
                placeholder="Seu nome"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                Email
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
                Telefone (Opcional)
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

            <div>
              <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-brand-cream dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-brand-brown dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-green dark:focus:border-brand-green"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-brown-light dark:text-slate-400 hover:text-brand-brown dark:hover:text-slate-300 transition"
                  aria-label={showPassword ? 'Esconder senha' : 'Mostrar senha'}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              <p className="text-xs text-brand-brown-light dark:text-slate-400 mt-1">Mínimo 6 caracteres</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                Confirmar Senha
              </label>
              <div className="relative">
                <input
                  type={showPasswordConfirm ? 'text' : 'password'}
                  name="passwordConfirm"
                  value={formData.passwordConfirm}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-brand-cream dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-brand-brown dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-green dark:focus:border-brand-green"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-brown-light dark:text-slate-400 hover:text-brand-brown dark:hover:text-slate-300 transition"
                  aria-label={showPasswordConfirm ? 'Esconder senha' : 'Mostrar senha'}
                >
                  {showPasswordConfirm ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 bg-brand-green text-white rounded-lg font-medium hover:bg-opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Criando conta...' : 'Criar Conta'}
            </button>
          </form>

          {/* Links */}
          <div className="mt-6 text-center text-sm">
            <p className="text-brand-brown-light dark:text-slate-400">
              Já tem conta?{' '}
              <Link href="/login" className="text-brand-green hover:underline font-medium">
                Faça login
              </Link>
            </p>
          </div>

          {/* Terms */}
          <div className="mt-6 text-center text-xs text-brand-brown-light dark:text-slate-400">
            <p>
              Ao se cadastrar, você concorda com nossos{' '}
              <Link href="#" className="text-brand-green hover:underline">
                Termos de Serviço
              </Link>
            </p>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link href="/" className="text-brand-brown-light dark:text-slate-400 hover:text-brand-green">
            ← Voltar para a página inicial
          </Link>
        </div>
      </div>
    </div>
  );
}


