import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { applyForLoan, getMyApplications } from '../api/loans';
import { getCreditScore } from '../api/transactions';
import BottomNav from '../components/BottomNav';
import type { LoanApplication } from '../types';

const statusColor: Record<string, string> = {
  APPROVED: 'text-sage-600 bg-sage-500/10',
  REJECTED: 'text-red-500 bg-red-50',
  PENDING:  'text-yellow-600 bg-yellow-50',
};

export default function LoansPage() {
  const queryClient = useQueryClient();

  const { data: scoreData } = useQuery({
    queryKey: ['creditScore'], queryFn: getCreditScore, retry: false,
  });
  const { data: loans, isLoading } = useQuery({
    queryKey: ['loans'], queryFn: getMyApplications,
  });

  const mutation = useMutation({
    mutationFn: applyForLoan,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['loans'] }),
  });

  const score = scoreData?.score ?? 0;
  const tiers = [
    { min: 500, max: 650, amount: 'R50 – R150',  label: 'Entry' },
    { min: 651, max: 750, amount: 'R151 – R350', label: 'Mid' },
    { min: 751, max: 850, amount: 'R351 – R500', label: 'Max' },
  ];

  const eligible = score >= 500;

  return (
    <div className="min-h-screen bg-cream-100 pb-32">
      <div className="px-5 pt-12 pb-4">
        <p className="text-gray-400 text-sm font-medium">Financial Services</p>
        <h1 className="text-2xl font-bold text-dark-800">Banking</h1>
      </div>

      {/* Credit tiers */}
      <div className="px-4 mb-4">
        <div className="bg-dark-900 rounded-4xl p-5 relative overflow-hidden">
          <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full
                          bg-sage-700 opacity-25" />
          <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">
            Your Score
          </p>
          <p className="text-white text-4xl font-bold font-mono mb-4">{score || '—'}</p>

          <div className="space-y-2 relative z-10">
            {tiers.map(tier => {
              const active = score >= tier.min && score <= tier.max;
              const unlocked = score >= tier.min;
              return (
                <div key={tier.label}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3
                    ${active ? 'bg-sage-500' : unlocked ? 'bg-white/10' : 'bg-white/5'}`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full
                      ${active ? 'bg-white' : unlocked ? 'bg-sage-400' : 'bg-gray-600'}`} />
                    <span className={`text-sm font-medium
                      ${active ? 'text-white' : unlocked ? 'text-gray-300' : 'text-gray-600'}`}>
                      {tier.label} Tier
                    </span>
                  </div>
                  <span className={`text-sm font-bold font-mono
                    ${active ? 'text-white' : unlocked ? 'text-gray-300' : 'text-gray-600'}`}>
                    {tier.amount}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Apply button */}
      <div className="px-4 mb-4">
        <button
          onClick={() => mutation.mutate()}
          disabled={!eligible || mutation.isPending}
          className="w-full bg-sage-500 hover:bg-sage-600 disabled:opacity-40
                     text-white font-bold py-4 rounded-3xl transition-colors shadow-sm">
          {mutation.isPending ? 'Processing...' : eligible
            ? 'Apply for Micro-Credit'
            : `Score ${500 - score} more points to unlock`}
        </button>
      </div>

      {/* Application history */}
      <div className="px-4">
        <h2 className="font-bold text-dark-800 mb-3">Applications</h2>
        {isLoading ? (
          <p className="text-gray-400 text-sm">Loading...</p>
        ) : !loans?.length ? (
          <div className="bg-white rounded-3xl p-6 text-center shadow-sm">
            <p className="text-gray-300 text-4xl mb-2">🏦</p>
            <p className="text-gray-400 text-sm">No applications yet</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            {loans.map((loan: LoanApplication, i: number) => (
              <div key={loan.id}
                className={`px-4 py-4 flex items-center gap-3
                  ${i < loans.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="w-11 h-11 rounded-2xl bg-sage-500/10
                                flex items-center justify-center">
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                    <rect x="2" y="6" width="20" height="14" rx="3"
                      stroke="#4a7c59" strokeWidth="1.8" />
                    <path d="M2 10h20" stroke="#4a7c59" strokeWidth="1.8" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-dark-800 text-sm">
                    R{Number(loan.amountRequested).toFixed(0)} Application
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5">{loan.decisionReason}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-xl
                  ${statusColor[loan.status]}`}>
                  {loan.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}