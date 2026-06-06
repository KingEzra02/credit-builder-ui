import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getCreditScore } from '../api/transactions';
import { getMyRewards } from '../api/rewards';
import BottomNav from '../components/BottomNav';

const badgeEmoji: Record<string, string> = {
  FIRST_TRANSACTION: '🎯', CONSISTENT_SAVER: '💰',
  SCORE_MILESTONE: '📈', STREAK_WEEK: '🔥', PLATINUM_TIER: '💎',
};

export default function ProfilePage() {
  const navigate = useNavigate();
  const fullName = localStorage.getItem('fullName') || 'User';
  const email = localStorage.getItem('email') || '';
  const initials = fullName.split(' ').map((n: string) => n[0]).join('').toUpperCase();

  const { data: scoreData } = useQuery({
    queryKey: ['creditScore'], queryFn: getCreditScore, retry: false,
  });
  const { data: rewards } = useQuery({
    queryKey: ['rewards'], queryFn: getMyRewards, retry: false,
  });

  const score = scoreData?.score ?? '—';
  const level = scoreData?.level ?? '—';

  return (
    <div className="min-h-screen bg-cream-100 pb-32">
      <div className="px-5 pt-12 pb-4">
        <p className="text-gray-400 text-sm font-medium">Settings</p>
        <h1 className="text-2xl font-bold text-dark-800">Account</h1>
      </div>

      {/* Profile card */}
      <div className="px-4 mb-4">
        <div className="bg-white rounded-4xl p-6 shadow-sm flex items-center gap-4">
          <div className="w-16 h-16 rounded-3xl bg-sage-500 flex items-center
                          justify-center text-white text-2xl font-bold">
            {initials}
          </div>
          <div>
            <p className="font-bold text-dark-800 text-lg">{fullName}</p>
            <p className="text-gray-400 text-sm">{email}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 mb-4 grid grid-cols-2 gap-3">
        <div className="bg-white rounded-3xl p-4 shadow-sm text-center">
          <p className="text-3xl font-bold font-mono text-dark-800">{score}</p>
          <p className="text-gray-400 text-xs mt-1">Credit Score</p>
        </div>
        <div className="bg-white rounded-3xl p-4 shadow-sm text-center">
          <p className="text-3xl font-bold text-dark-800">
            {typeof level === 'string'
              ? level.charAt(0) + level.slice(1).toLowerCase()
              : '—'}
          </p>
          <p className="text-gray-400 text-xs mt-1">Level</p>
        </div>
      </div>

      {/* Badges */}
      {rewards && rewards.length > 0 && (
        <div className="px-4 mb-4">
          <h2 className="font-bold text-dark-800 mb-3">Badges Earned</h2>
          <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
            {rewards.map((r: any, i: number) => (
              <div key={r.id}
                className={`flex items-center gap-3 px-4 py-3.5
                  ${i < rewards.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <span className="text-2xl">{badgeEmoji[r.badgeType]}</span>
                <div>
                  <p className="font-semibold text-dark-800 text-sm">{r.badgeName}</p>
                  <p className="text-gray-400 text-xs">
                    {new Date(r.earnedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Logout */}
      <div className="px-4">
        <button
          onClick={() => { localStorage.clear(); navigate('/login'); }}
          className="w-full bg-white rounded-3xl p-4 shadow-sm flex items-center
                     justify-between text-red-400 font-semibold hover:bg-red-50
                     transition-colors">
          <span>Sign Out</span>
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
            <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <BottomNav />
    </div>
  );
}