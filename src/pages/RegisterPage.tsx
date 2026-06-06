import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/auth';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '', email: '', password: '',
    saIdNumber: '', employmentStatus: 'STUDENT'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await register(form);
      localStorage.setItem('token', res.token);
      localStorage.setItem('fullName', res.fullName);
      localStorage.setItem('email', form.email);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col">
      <div className="bg-dark-900 px-6 pt-16 pb-12 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-sage-700 opacity-20" />
        <div className="relative z-10">
          <div className="w-14 h-14 rounded-3xl bg-sage-500 flex items-center justify-center mb-6">
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
              <rect x="2" y="6" width="20" height="14" rx="3" stroke="white" strokeWidth="2" />
              <path d="M2 10h20" stroke="white" strokeWidth="2" />
              <path d="M6 15h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">CreditBuilder</h1>
          <p className="text-gray-400">Start your credit journey today</p>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-t-4xl -mt-6 px-6 pt-8 pb-6 shadow-2xl overflow-y-auto">
        <h2 className="text-2xl font-bold text-dark-800 mb-6">Create account</h2>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-500
                          rounded-2xl px-4 py-3 mb-4 text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { label: 'Full Name', key: 'fullName', type: 'text', placeholder: 'Thabo Nkosi' },
            { label: 'Email', key: 'email', type: 'email', placeholder: 'thabo@gmail.com' },
            { label: 'Password', key: 'password', type: 'password', placeholder: 'Min 8 characters' },
            { label: 'SA ID Number', key: 'saIdNumber', type: 'text', placeholder: '0001015009087 (optional)' },
          ].map(field => (
            <div key={field.key}>
              <label className="block text-xs font-semibold text-gray-400
                                 uppercase tracking-wider mb-2">{field.label}</label>
              <input type={field.type}
                value={(form as any)[field.key]}
                onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                className="w-full bg-cream-100 rounded-2xl px-4 py-4 text-dark-800
                           font-medium focus:outline-none focus:ring-2
                           focus:ring-sage-500/30 placeholder:text-gray-300"
                placeholder={field.placeholder}
                required={field.key !== 'saIdNumber'} />
            </div>
          ))}

          <div>
            <label className="block text-xs font-semibold text-gray-400
                               uppercase tracking-wider mb-2">Employment Status</label>
            <select value={form.employmentStatus}
              onChange={e => setForm({ ...form, employmentStatus: e.target.value })}
              className="w-full bg-cream-100 rounded-2xl px-4 py-4 text-dark-800
                         font-medium focus:outline-none focus:ring-2 focus:ring-sage-500/30">
              <option value="STUDENT">Student</option>
              <option value="EMPLOYED">Employed</option>
              <option value="SELF_EMPLOYED">Self Employed</option>
              <option value="UNEMPLOYED">Unemployed</option>
            </select>
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-sage-500 hover:bg-sage-600 disabled:opacity-50
                       text-white font-bold py-4 rounded-2xl transition-colors mt-2">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-gray-400 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-sage-600 font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}