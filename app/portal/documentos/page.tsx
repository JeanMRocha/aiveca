import { Download, FileText } from ''lucide-react'';

const documents = [
  {
    id: ''1'',
    name: ''RG_frente.pdf'',
    type: ''Identidade'',
    size: ''1.2 MB'',
    date: ''2024-03-15'',
  },
];

export const metadata = {
  title: ''Meus Documentos - Portal AIVECA'',
};

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-brand-brown dark:text-white">
          Meus Documentos
        </h1>
        <p className="text-brand-brown-light dark:text-slate-400 mt-1">
          Envie e gerencie seus documentos
        </p>
      </div>

      {/* Upload Area */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-8 border-2 border-dashed border-brand-cream dark:border-slate-600 text-center cursor-pointer hover:border-brand-green transition">
        <p className="text-lg font-bold text-brand-brown dark:text-white mb-2">
          Arraste documentos aqui
        </p>
        <p className="text-xs text-brand-brown-light dark:text-slate-500">
          PDF, DOC, XLS até 10 MB
        </p>
      </div>

      {/* Documents List */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
        <h2 className="text-xl font-bold text-brand-brown dark:text-white mb-4">
          Documentos Enviados
        </h2>
        <div className="space-y-3">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-4 bg-brand-cream dark:bg-slate-700 rounded-lg"
            >
              <div className="flex items-center gap-3 flex-1">
                <FileText className="w-5 h-5 text-brand-green" />
                <div className="flex-1">
                  <p className="font-semibold text-brand-brown dark:text-white">
                    {doc.name}
                  </p>
                  <p className="text-xs text-brand-brown-light dark:text-slate-400">
                    {doc.type} • {doc.size}
                  </p>
                </div>
              </div>
              <button className="p-2 text-brand-green hover:opacity-80 rounded-lg">
                <Download className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
