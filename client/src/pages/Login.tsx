import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@fundsroom.test');
  const [password, setPassword] = useState('Password123!');
  const [error, setError] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (error) {
      setError(
        (error as { response?: { data?: { message?: string } } }).response?.data?.message ||
          'We could not sign you in. Please check your details.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col lg:flex-row">
        <aside className="hidden basis-[40%] flex-col justify-between bg-slate-100 p-10 lg:flex">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-3xl bg-indigo-100 text-lg font-black text-indigo-700">F</div>
              <div>
                <p className="text-xl font-semibold text-slate-900">FundsRoom</p>
                <p className="text-sm text-slate-500">Operations portal</p>
              </div>
            </div>

            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-slate-700 shadow-sm">
                <ShieldCheck size={16} /> Secure access
              </span>
              <h1 className="max-w-[22rem] text-4xl font-semibold leading-tight text-slate-900">
                Simple operations for your daily work.
              </h1>
              <p className="max-w-sm text-sm leading-7 text-slate-600">
                Sign in to manage customers, stock, and challans in one minimal workspace.
              </p>
            </div>
          </div>

          <p className="text-sm text-slate-500">Demo access: admin@fundsroom.test · Password123!</p>
        </aside>

        <main className="flex flex-1 items-center justify-center p-8 sm:p-10">
          <form onSubmit={submit} className="w-full max-w-md space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <div className="mb-8">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-slate-100 text-lg font-black text-slate-900">
                  F
                </div>
                <h2 className="text-3xl font-semibold text-slate-900">Welcome back</h2>
                <p className="mt-2 text-sm text-slate-500">Sign in with your employee account.</p>
              </div>

              {error && (
                <div role="alert" className="mb-5 rounded-3xl border border-rose-500/20 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              )}

              <label className="block">
                <span className="form-label">Email address</span>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-4 text-slate-400" size={18} />
                  <input
                    className="pl-12"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@company.com"
                  />
                </div>
              </label>

              <label className="block">
                <span className="form-label">Password</span>
                <div className="relative">
                  <LockKeyhole className="pointer-events-none absolute left-4 top-4 text-slate-400" size={18} />
                  <input
                    className="pl-12 pr-12"
                    type={show ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    aria-label={show ? 'Hide password' : 'Show password'}
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-3 rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"
                  >
                    {show ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </label>

              <button disabled={loading} className="btn mt-6 w-full">
                {loading ? 'Signing in…' : 'Sign in to FundsRoom'}
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

