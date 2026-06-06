import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../api/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await login(form);
      localStorage.setItem('token', res.token);
      localStorage.setItem('fullName', res.fullName);
      localStorage.setItem('email', form.email);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col">
      {/* Top dark panel */}
      <div className="bg-dark-900 px-6 pt-16 pb-12 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full
                        bg-sage-700 opacity-20" />
        <div className="absolute -bottom-16 -left-8 w-56 h-56 rounded-full
                        bg-sage-600 opacity-15" />
        <div className="relative z-10">
          <div className="w-14 h-14 rounded-3xl bg-sage-500 flex items-center
                          justify-center mb-6">
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
              <rect x="2" y="6" width="20" height="14" rx="3"
                stroke="white" strokeWidth="2" />
              <path d="M2 10h20" stroke="white" strokeWidth="2" />
              <path d="M6 15h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">CreditBuilder</h1>
          <p className="text-gray-400">Build your financial future</p>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 bg-white rounded-t-4xl -mt-6 px-6 pt-8 pb-6 shadow-2xl">
        <h2 className="text-2xl font-bold text-dark-800 mb-6">Welcome back</h2>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-500
                          rounded-2xl px-4 py-3 mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400
                               uppercase tracking-wider mb-2">Email</label>
            <input type="email" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              className="w-full bg-cream-100 rounded-2xl px-4 py-4 text-dark-800
                         font-medium focus:outline-none focus:ring-2
                         focus:ring-sage-500/30 placeholder:text-gray-300"
              placeholder="thabo@gmail.com" required />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-400
                               uppercase tracking-wider mb-2">Password</label>
            <input type="password" value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              className="w-full bg-cream-100 rounded-2xl px-4 py-4 text-dark-800
                         font-medium focus:outline-none focus:ring-2
                         focus:ring-sage-500/30 placeholder:text-gray-300"
              placeholder="••••••••" required />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-sage-500 hover:bg-sage-600 disabled:opacity-50
                       text-white font-bold py-4 rounded-2xl transition-colors mt-2">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-sage-600 font-semibold hover:underline">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}