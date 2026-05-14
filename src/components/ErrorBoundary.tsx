'use client';

import React from 'react';
import { logger } from '@/lib/logger';

interface Props {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    logger.error('ErrorBoundary', `React component error: ${error.message}`, {
      componentStack: errorInfo.componentStack,
    });
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-screen flex items-center justify-center px-4 bg-brand-cream dark:bg-slate-950">
            <div className="max-w-md w-full bg-white dark:bg-slate-800 rounded-lg shadow-md p-8">
              <h1 className="text-3xl font-bold text-brand-brown dark:text-white mb-4">
                Algo deu errado
              </h1>
              <p className="text-brand-brown-light dark:text-slate-400 mb-6">
                Desculpe, encontramos um erro inesperado. Por favor, recarregue a página e tente novamente.
              </p>
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="text-xs text-red-600 dark:text-red-400 mb-6 p-4 bg-red-50 dark:bg-red-950 rounded">
                  <summary className="cursor-pointer font-semibold mb-2">Detalhes do erro</summary>
                  <pre className="overflow-auto whitespace-pre-wrap break-words">
                    {this.state.error.message}
                    {'\n'}
                    {this.state.error.stack}
                  </pre>
                </details>
              )}
              <button
                onClick={() => window.location.reload()}
                className="w-full px-4 py-2 bg-brand-green text-white rounded-lg font-medium hover:bg-opacity-90 transition"
              >
                Recarregar Página
              </button>
            </div>
          </div>
        )
      );
    }

    return this.props.children;
  }
}
