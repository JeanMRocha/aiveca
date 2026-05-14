import { DollarSign, CreditCard } from ''lucide-react'';

const payments = [
  {
    id: ''1'',
    service: ''Crédito Rural PRONAF'',
    amount: ''R$ 3.500'',
    status: ''pendente'',
    dueDate: ''2024-04-15'',
  },
  {
    id: ''2'',
    service: ''Regularização CAR'',
    amount: ''R$ 2.000'',
    status: ''pago'',
    paidDate: ''2024-03-10'',
  },
];

export const metadata = {
  title: ''Meus Pagamentos - Portal AIVECA'',
};

export default function PaymentsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-brand-brown dark:text-white">
          Meus Pagamentos
        </h1>
        <p className="text-brand-brown-light dark:text-slate-400 mt-1">
          Histórico e status de pagamentos
        </p>
      </div>

      {/* Summary */}
      <div className="bg-white dark:bg-slate-800 rounded-lg p-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
              Pendente
            </p>
            <p className="text-3xl font-bold text-brand-green mt-2">
              R$ 3.500
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-brand-brown-light dark:text-slate-400 uppercase">
              Pago
            </p>
            <p className="text-3xl font-bold text-brand-brown dark:text-white mt-2">
              R$ 2.000
            </p>
          </div>
        </div>
      </div>

      {/* Payments List */}
      <div className="space-y-3">
        {payments.map((payment) => (
          <div
            key={payment.id}
            className="bg-white dark:bg-slate-800 rounded-lg p-6 flex items-center justify-between"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="p-3 bg-brand-cream dark:bg-slate-700 rounded-lg">
                <DollarSign className="w-6 h-6 text-brand-green" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-brand-brown dark:text-white">
                  {payment.service}
                </h3>
                <p className="text-sm text-brand-brown-light dark:text-slate-400">
                  {payment.status === ''pago''
                    ? `Pago em ${new Date(payment.paidDate!).toLocaleDateString(''pt-BR'')}`
                    : `Vencimento em ${new Date(payment.dueDate!).toLocaleDateString(''pt-BR'')}`}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-brand-brown dark:text-white">
                {payment.amount}
              </p>
              <span
                className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${ payment.status === ''pago'' ? ''bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'' : ''bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200''}`}
              >
                {payment.status === ''pago'' ? ''Pago'' : ''Pendente''}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-brand-green dark:bg-brand-green dark:bg-opacity-20 text-white rounded-lg p-6 text-center">
        <CreditCard className="w-12 h-12 mx-auto mb-3" />
        <h3 className="font-bold mb-2">Pagar agora</h3>
        <p className="text-sm text-brand-cream dark:text-slate-300 mb-4">
          Use Mercado Pago ou transferência bancária
        </p>
        <button className="px-6 py-2 bg-white text-brand-green rounded-lg font-semibold hover:opacity-90">
          Pagar
        </button>
      </div>
    </div>
  );
}
