import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCreditScore } from '../api/transactions';
import { getMyRewards } from '../api/rewards';
import { applyForLoan, getMyApplications } from '../api/loans';
import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';
import BottomNav from '../components/BottomNav';
import type { Reward, LoanApplication } from '../types';

const levelColors: Record<string, string> = {
  BEGINNER: '#9ca3af', BRONZE: '#f97316',
  SILVER: '#64748b',   GOLD: '#eab308', PLATINUM: '#06b6d4',
};

const badgeEmoji: Record<string, string> = {
  FIRST_TRANSACTION: '🎯', CONSISTENT_SAVER: '💰',
  SCORE_MILESTONE: '📈',   STREAK_WEEK: '🔥', PLATINUM_TIER: '💎',
};

const loanEligibility = (score: number) => {
  if (score >= 751) return { amount: 'R500', eligible: true };
  if (score >= 651) return { amount: 'R350', eligible: true };
  if (score >= 500) return { amount: 'R150', eligible: true };
  return { amount: null, eligible: false };
};

// Mock sparkline data based on score
const buildSparkline = (score: number) => {
  const base = Math.max(300, score - 200);
  return [
    { v: base },
    { v: base + 40 },
    { v: base + 20 },
    { v: base + 80 },
    { v: base + 60 },
    { v: base + 120 },
    { v: score },
  ];
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fullName = localStorage.getItem('fullName') || 'User';
  const firstName = fullName.split(' ')[0];

  const { data: scoreData, isLoading } = useQuery({
    queryKey: ['creditScore'], queryFn: getCreditScore, retry: false,
  });
  const { data: rewards } = useQuery({
    queryKey: ['rewards'], queryFn: getMyRewards, retry: false,
  });
  const { data: loans } = useQuery({
    queryKey: ['loans'], queryFn: getMyApplications, retry: false,
  });

  const loanMutation = useMutation({
    mutationFn: applyForLoan,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['loans'] }),
  });

  const score   = scoreData?.score ?? null;
  const level   = scoreData?.level ?? 'BEGINNER';
  const breakdown = scoreData?.breakdown ?? null;
  const eligibility = score ? loanEligibility(score) : null;
  const latestLoan: LoanApplication | null = loans?.[0] ?? null;
  const sparkline = score ? buildSparkline(score) : [];

  // Score ring
  const r = 54;
  const circ = 2 * Math.PI * r;
  const pct = score ? (score - 300) / 550 : 0;
  const offset = circ - pct * circ;
  const levelColor = levelColors[level] ?? '#4a7c59';

  return (
    <div className="min-h-screen bg-cream-100 pb-32">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">Good morning</p>
          <h1 className="text-2xl font-bold text-dark-800">{firstName}</h1>
        </div>
        <button
          onClick={() => { localStorage.clear(); navigate('/login'); }}
          className="w-10 h-10 rounded-2xl bg-white shadow-sm flex items-center
                     justify-center text-gray-400 hover:text-gray-600 transition-colors">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Main Card — dark green */}
      <div className="mx-4">
        <div className="bg-dark-900 rounded-4xl p-6 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full
                          bg-sage-700 opacity-30" />
          <div className="absolute -bottom-12 -left-6 w-48 h-48 rounded-full
                          bg-sage-600 opacity-20" />

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-gray-400 text-xs font-medium tracking-wider uppercase mb-1">
                  Credit Score
                </p>
                {isLoading ? (
                  <p className="text-white text-4xl font-bold">—</p>
                ) : score ? (
                  <p className="text-white text-4xl font-bold font-mono">{score}</p>
                ) : (
                  <p className="text-gray-400 text-lg">Log a transaction</p>
                )}
                <p className="text-gray-500 text-xs mt-1">out of 850</p>
              </div>

              {/* Score ring */}
              {score && (
                <svg width="80" height="80" viewBox="0 0 128 128">
                  <circle cx="64" cy="64" r={r} fill="none"
                    stroke="#2d2d2d" strokeWidth="12" />
                  <circle cx="64" cy="64" r={r} fill="none"
                    stroke={levelColor} strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={offset}
                    transform="rotate(-90 64 64)"
                    style={{ transition: 'stroke-dashoffset 1.2s ease' }} />
                  <text x="64" y="70" textAnchor="middle"
                    fill="white" fontSize="14" fontWeight="600"
                    fontFamily="DM Sans">{level?.charAt(0) + level?.slice(1).toLowerCase()}</text>
                </svg>
              )}
            </div>

            {/* Sparkline */}
            {sparkline.length > 0 && (
              <div className="h-16 -mx-2 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sparkline}>
                    <Line type="monotone" dataKey="v" stroke="#4a7c59"
                      strokeWidth={2} dot={false} />
                    <Tooltip
                      contentStyle={{ background: '#1a1a1a', border: 'none',
                        borderRadius: 8, color: '#fff', fontSize: 12 }}
                      formatter={(value: any) => [value, 'Score']}
                      labelFormatter={() => ''} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Quick actions */}
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/transactions')}
                className="flex-1 bg-sage-500 hover:bg-sage-600 text-white
                           font-semibold py-3 rounded-2xl text-sm transition-colors
                           flex items-center justify-center gap-2">
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                  <path d="M12 5v14M5 12h14" stroke="white"
                    strokeWidth="2" strokeLinecap="round" />
                </svg>
                Add Money
              </button>
              {eligibility?.eligible && (
                <button
                  onClick={() => loanMutation.mutate()}
                  disabled={loanMutation.isPending}
                  className="flex-1 bg-white/10 hover:bg-white/20 text-white
                             font-semibold py-3 rounded-2xl text-sm transition-colors
                             flex items-center justify-center gap-2 disabled:opacity-50">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <path d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {loanMutation.isPending ? 'Applying...' : 'Withdraw'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Loan result */}
      {latestLoan && (
        <div className="mx-4 mt-3">
          <div className={`rounded-3xl p-4 flex items-center gap-3
            ${latestLoan.status === 'APPROVED'
              ? 'bg-sage-500/10 border border-sage-500/20'
              : 'bg-red-50 border border-red-100'}`}>
            <div className={`w-10 h-10 rounded-2xl flex items-center justify-center
              ${latestLoan.status === 'APPROVED' ? 'bg-sage-500' : 'bg-red-400'}`}>
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                {latestLoan.status === 'APPROVED'
                  ? <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5"
                      strokeLinecap="round" strokeLinejoin="round" />
                  : <path d="M6 18L18 6M6 6l12 12" stroke="white" strokeWidth="2.5"
                      strokeLinecap="round" />}
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm text-dark-800">
                {latestLoan.status === 'APPROVED'
                  ? `Loan Approved — R${Number(latestLoan.amountRequested).toFixed(0)}`
                  : 'Loan Not Approved'}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{latestLoan.decisionReason}</p>
            </div>
          </div>
        </div>
      )}

      {/* Overviews — score breakdown */}
      {breakdown && (
        <div className="px-4 mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-dark-800">Overviews</h2>
            <span className="text-xs text-gray-400">Score factors</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(breakdown).map(([key, value]) => (
              <div key={key} className="bg-white rounded-3xl p-4 shadow-sm">
                <div className="w-8 h-8 rounded-xl bg-sage-500/10 flex items-center
                                justify-center mb-3">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
                    <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      stroke="#4a7c59" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-gray-400 text-xs mb-1 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </p>
                <p className="text-dark-800 font-bold text-lg">+{value}</p>
                <p className="text-gray-400 text-xs">points</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Badges */}
      {rewards && rewards.length > 0 && (
        <div className="px-4 mt-6">
          <h2 className="font-bold text-dark-800 mb-3">Achievements</h2>
          <div className="flex gap-2 flex-wrap">
            {rewards.map((r: Reward) => (
              <div key={r.id}
                className="bg-white rounded-2xl px-4 py-2 shadow-sm
                           flex items-center gap-2">
                <span className="text-base">{badgeEmoji[r.badgeType]}</span>
                <span className="text-xs font-medium text-dark-800">{r.badgeName}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}