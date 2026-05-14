import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-brown dark:bg-slate-950 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-bold text-lg mb-2">AIVECA</h3>
            <p className="text-brand-cream text-sm">
              Consultoria em Agronomia — Jean e Maysa
            </p>
          </div>

          {/* Serviços */}
          <div>
            <h4 className="font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm text-brand-cream">
              <li>
                <Link href="/servicos" className="hover:text-brand-green">
                  Crédito Rural
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="hover:text-brand-green">
                  Despachante Agrícola
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="hover:text-brand-green">
                  Anotações Técnicas
                </Link>
              </li>
              <li>
                <Link href="/servicos" className="hover:text-brand-green">
                  Consultoria Técnica
                </Link>
              </li>
            </ul>
          </div>

          {/* Conteúdo */}
          <div>
            <h4 className="font-semibold mb-4">Conteúdo</h4>
            <ul className="space-y-2 text-sm text-brand-cream">
              <li>
                <Link href="/blog" className="hover:text-brand-green">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/educacional" className="hover:text-brand-green">
                  Educacional
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="hover:text-brand-green">
                  Sobre Nós
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-brand-cream">
              <li>
                <Link href="#" className="hover:text-brand-green">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-green">
                  Termos de Serviço
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-brand-green">
                  Contato
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-brown-light dark:border-slate-800 pt-8 text-center text-sm text-brand-cream dark:text-slate-400">
          <p>
            © {currentYear} AIVECA Consultoria. Desenvolvido com{' '}
            <span className="text-brand-green">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
