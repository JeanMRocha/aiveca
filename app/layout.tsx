import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { ToastProvider } from "@/contexts/ToastContext";
import { ToastContainer } from "@/components/ToastContainer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aiveca.com.br"),
  title: {
    default: "AIVECA Consultoria - Serviços Agronômicos",
    template: "%s | AIVECA Consultoria",
  },
  alternates: { canonical: "/" },
  description: "Consultoria em agronomia: crédito rural, documentos rurais, projetos técnicos e assessoria agrícola. Jean e Maysa - Engenheiros Agrônomos.",
  keywords: ["agronomia", "consultoria agrícola", "crédito rural", "sicoob", "documentos rurais"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-brand-cream dark:bg-slate-950">
        <ThemeProvider>
          <ToastProvider>
            <ErrorBoundary>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <ToastContainer />
            </ErrorBoundary>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
