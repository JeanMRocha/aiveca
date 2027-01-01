import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Criar conta",
  description: "Cadastre-se na AIVECA Consultoria para solicitar serviços agronômicos.",
  alternates: { canonical: "/cadastro" },
  robots: { index: false, follow: false },
};

export default function CadastroLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
