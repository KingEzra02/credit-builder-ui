import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTransactions, logTransaction } from '../api/transactions';
import BottomNav from '../components/BottomNav';
import type { TransactionRequest, TransactionCategory } from '../types';

const INCOME_CATS: TransactionCategory[] = ['SALARY', 'FREELANCE', 'ALLOWANCE', 'OTHER_INCOME'];
const EXPENSE_CATS: TransactionCategory[] = ['FOOD', 'TRANSPORT', 'AIRTIME', 'ENTERTAINMENT', 'SAVINGS', 'EDUCATION', 'RENT', 'OTHER_EXPENSE'];

const catIcon: Record<string, string> = {
  SALARY: '💼', FREELANCE: '💻', ALLOWANCE: '🎓', OTHER_INCOME: '💵',
  FOOD: '🍔', TRANSPORT: '🚌', AIRTIME: '📱', ENTERTAINMENT: '🎬',
  SAVINGS: '🏦', EDUCATION: '📚', RENT: '🏠', OTHER_EXPENSE: '💸',
};

export default function TransactionsPage() {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<TransactionRequest>({
    type: 'INCOME',
    amount: 0,
    category: 'SALARY',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [success, setSuccess] = useState('');

  const { data: transactions, isLoading } = useQuery({
    queryKey: ['transactions'],
    queryFn: getTransactions,
  });

  const mutation = useMutation({
    mutationFn: logTransaction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] });
      queryClient.invalidateQueries({ queryKey: ['creditScore'] });
      setSuccess('Transaction logged!');
      setShowForm(false);
      setTimeout(() => setSuccess(''), 3000);
      setForm({
        type: 'INCOME',
        amount: 0,
        category: 'SALARY',
        description: '',
        date: new Date().toISOString().split('T')[0],
      });
    },
  });

  const categories = form.type === 'INCOME' ? INCOME_CATS : EXPENSE_CATS;

  // Group transactions by date
  const grouped: Record<string, typeof transactions> = {};
  transactions?.forEach((t: any) => {
    const d = t.date;
    if (!grouped[d]) grouped[d] = [];
    grouped[d]!.push(t);
  });

  return (
    <div className="min-h-screen bg-cream-100 pb-36">
      {/* Centered Page Container */}
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="px-5 pt-12 pb-4 flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm font-medium">Overview</p>
            <h1 className="text-2xl font-bold text-dark-800">Your Activity</h1>
          </div>
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="w-10 h-10 rounded-2xl bg-sage-500 shadow-sm flex items-center justify-center text-white hover:bg-sage-600 transition-colors touch-manipulation cursor-pointer"
          >
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
              <path d="M12 5v14M5 12h14" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {success && (
          <div className="mx-5 mb-4 bg-sage-500/10 border border-sage-500/20 rounded-2xl px-4 py-3 text-sage-600 text-sm font-medium">
            {success}
          </div>
        )}

        {/* Transaction list */}
        <div className="px-5">
          {isLoading ? (
            <p className="text-gray-400 text-sm text-center py-8">Loading...</p>
          ) : Object.keys(grouped).length === 0 ? (
            <div className="bg-white rounded-3xl p-8 text-center shadow-sm">
              <p className="text-gray-300 text-5xl mb-3">📋</p>
              <p className="font-semibold text-dark-800">No transactions yet</p>
              <p className="text-gray-400 text-sm mt-1">Tap + to log your first one</p>
            </div>
          ) : (
            Object.entries(grouped).map(([date, txs]) => (
              <div key={date} className="mb-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
                  {date}
                </p>
                <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100">
                  {txs!.map((t: any, i: number) => (
                    <div
                      key={t.id}
                      className={`flex items-center gap-3 px-4 py-3.5 ${
                        i < txs!.length - 1 ? 'border-b border-gray-50' : ''
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-2xl flex items-center justify-center text-lg ${
                          t.type === 'INCOME' ? 'bg-sage-500/10' : 'bg-red-50'
                        }`}
                      >
                        {catIcon[t.category] ?? '💳'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-dark-800 text-sm">
                          {t.category.replace('_', ' ')}
                        </p>
                        {t.description && (
                          <p className="text-gray-400 text-xs truncate">{t.description}</p>
                        )}
                      </div>
                      <span
                        className={`font-bold text-sm font-mono ${
                          t.type === 'INCOME' ? 'text-sage-600' : 'text-red-400'
                        }`}
                      >
                        {t.type === 'INCOME' ? '+' : '-'}R{Number(t.amount).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add Transaction Modal / Bottom Sheet */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
            onClick={() => setShowForm(false)}
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl z-50 max-h-[85vh] overflow-y-auto pb-32 sm:pb-6">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-4 sm:hidden" />
            <h2 className="text-xl font-bold text-dark-800 mb-5 text-center sm:text-left">
              Log Transaction
            </h2>

            {/* Type toggle */}
            <div className="flex bg-cream-100 rounded-2xl p-1 mb-4 w-full">
              {(['INCOME', 'EXPENSE'] as const).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      type: t,
                      category: t === 'INCOME' ? 'SALARY' : 'FOOD',
                    })
                  }
                  style={{ WebkitTapHighlightColor: 'transparent' }}
                  className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer select-none touch-manipulation ${
                    form.type === t
                      ? t === 'INCOME'
                        ? 'bg-sage-500 text-white shadow-sm'
                        : 'bg-red-400 text-white shadow-sm'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {t === 'INCOME' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={form.amount || ''}
                onChange={e => setForm({ ...form, amount: parseFloat(e.target.value) || 0 })}
                className="w-full bg-cream-100 rounded-2xl px-4 py-3.5 text-dark-800 font-medium focus:outline-none focus:ring-2 focus:ring-sage-500/30 placeholder:text-gray-300"
                placeholder="Amount (R)"
              />

              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value as TransactionCategory })}
                className="w-full bg-cream-100 rounded-2xl px-4 py-3.5 text-dark-800 font-medium focus:outline-none focus:ring-2 focus:ring-sage-500/30"
              >
                {categories.map(c => (
                  <option key={c} value={c}>
                    {catIcon[c]} {c.replace('_', ' ')}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                className="w-full bg-cream-100 rounded-2xl px-4 py-3.5 text-dark-800 font-medium focus:outline-none focus:ring-2 focus:ring-sage-500/30"
              />

              <input
                type="text"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                className="w-full bg-cream-100 rounded-2xl px-4 py-3.5 text-dark-800 font-medium focus:outline-none focus:ring-2 focus:ring-sage-500/30 placeholder:text-gray-300"
                placeholder="Description (optional)"
              />
            </div>

            <button
              type="button"
              onClick={() => mutation.mutate(form)}
              disabled={mutation.isPending || !form.amount}
              className="w-full mt-6 bg-sage-500 hover:bg-sage-600 active:bg-sage-700 disabled:opacity-50 text-white font-bold py-4 rounded-2xl transition-all shadow-md touch-manipulation cursor-pointer"
            >
              {mutation.isPending ? 'Saving...' : 'Log Transaction'}
            </button>
          </div>
        </div>
      )}

      {/* Global Fixed Navigation */}
      <BottomNav />
    </div>
  );
}