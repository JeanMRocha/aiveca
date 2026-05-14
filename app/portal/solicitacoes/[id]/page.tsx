import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function TicketDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/portal/solicitacoes" className="text-brand-green">
          <ArrowLeft className="w-5 h-5 inline mr-2" />
          Voltar
        </Link>
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
        <h1 className="text-2xl font-bold text-brand-brown dark:text-white mb-4">
          Solicitação #{params.id}
        </h1>
        <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded text-sm">
          Em Andamento
        </span>
      </div>
    </div>
  );
}