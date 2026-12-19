import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ADMIN_CREDENTIALS } from '../../config';

export default function AdminLogin() {
  const { adminLogin, isAdmin } = useStore();
  const nav = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');

  if (isAdmin) return <Navigate to="/admin" replace />;

  const submit = (e) => {
    e.preventDefault();
    if (adminLogin(email, password)) nav('/admin', { replace: true });
    else setError('Incorrect email or password.');
  };

  return (
    <div className="grid min-h-screen bg-cream lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-maroon-800 via-maroon-900 to-[#2a0714] p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-gold/30" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-[28rem] w-[28rem] rounded-full border border-gold/20" />
        <div className="relative">
          <p className="font-display text-3xl font-bold">Shanmuga Silks</p>
          <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-light">Attur · Store Admin</p>
        </div>
        <div className="relative max-w-md">
          <h1 className="text-4xl font-semibold leading-tight">Run your shop, one dashboard.</h1>
          <p className="mt-4 text-maroon-100/80">Manage orders, customers, products and stock — all in one private place.</p>
        </div>
        <p className="relative text-xs text-maroon-300">Restricted area · Authorised staff only</p>
      </div>

      <div className="flex items-center justify-center p-6 sm:p-12">
        <form onSubmit={submit} className="w-full max-w-sm animate-fadeUp">
          <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-maroon-700 text-gold-light shadow-soft"><Lock size={24} /></span>
          <h2 className="text-3xl font-semibold text-maroon-800">Admin Login</h2>
          <p className="mt-1 text-sm text-ink/60">Sign in to manage Shanmuga Silks.</p>

          <div className="mt-8 space-y-5">
            <div>
              <label className="label" htmlFor="ae">Email</label>
              <input id="ae" type="email" required value={email} onChange={(e) => { setEmail(e.target.value); setError(''); }} className="input" placeholder="admin@shanmugasilks.in" autoComplete="username" />
            </div>
            <div>
              <label className="label" htmlFor="ap">Password</label>
              <div className="relative">
                <input id="ap" type={show ? 'text' : 'password'} required value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} className="input pr-12" placeholder="••••••••" autoComplete="current-password" />
                <button type="button" onClick={() => setShow((s) => !s)} aria-label="Toggle password" className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/45 hover:text-maroon-700">
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            {error && <p className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700">{error}</p>}
            <button className="btn-primary w-full py-3.5">Sign In</button>
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-gold bg-gold-light/20 p-4 text-xs text-ink/70">
            <p className="font-semibold text-maroon-800">Demo credentials (phase 1)</p>
            <p className="mt-1">Email: <code className="font-semibold">{ADMIN_CREDENTIALS.email}</code></p>
            <p>Password: <code className="font-semibold">{ADMIN_CREDENTIALS.password}</code></p>
          </div>

          <Link to="/" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-maroon-700 hover:underline">
            <ArrowLeft size={15} /> Back to store
          </Link>
        </form>
      </div>
    </div>
  );
}
