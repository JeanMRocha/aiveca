'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useNotification } from '@/hooks/useNotification';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const notification = useNotification();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single();

        const role = profile?.role || 'client';
        notification.success('Login realizado com sucesso!');
        router.push(role === 'admin' ? '/admin' : '/portal');
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Erro ao fazer login';
      setError(errorMsg);
      notification.error(errorMsg);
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
            <h1 className="text-3xl font-bold text-brand-brown dark:text-white mb-2">Entrar</h1>
            <p className="text-brand-brown-light dark:text-slate-400">Acesse seu portal AIVECA</p>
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
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-2 border border-brand-cream dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-brand-brown dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-green dark:focus:border-brand-green"
                placeholder="seu@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-brand-brown dark:text-white mb-2">
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 bg-brand-green text-white rounded-lg font-medium hover:bg-opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Entrando...' : 'Entrar'}
            </button>
          </form>

          {/* Links */}
          <div className="mt-6 space-y-2 text-center text-sm">
            <p className="text-brand-brown-light dark:text-slate-400">
              Não tem conta?{' '}
              <Link href="/cadastro" className="text-brand-green hover:underline font-medium">
                Cadastre-se
              </Link>
            </p>
            <p>
              <Link href="/recuperar-senha" className="text-brand-brown-light dark:text-slate-400 hover:text-brand-green">
                Esqueceu a senha?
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


