import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import AuthLayout from '../components/auth/auth-layout';
import FormInput from '../components/auth/form-input';
import { authApi } from '../services/api';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showUnverifiedModal, setShowUnverifiedModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in both email and password.');
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.login({
        email: formData.email,
        password: formData.password,
      });

      // Update or store user info for sidebar rendering
      const existingUser = localStorage.getItem('viralhook_user');
      const parsedUser = existingUser ? JSON.parse(existingUser) : {};
      localStorage.setItem(
        'viralhook_user',
        JSON.stringify({
          ...parsedUser,
          email: formData.email,
          name: parsedUser.name || formData.email.split('@')[0],
        })
      );

      // Navigate to Chatbot Dashboard after successful login
      navigate('/dashboard');
    } catch (err) {
      const errMsg = err.message || 'Failed to sign in. Please try again.';
      setError(errMsg);
      if (errMsg.toLowerCase().includes('verif')) {
        setShowUnverifiedModal(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to keep generating viral scripts."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-300 flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <FormInput
          label="Email"
          name="email"
          type="email"
          placeholder="you@creator.com"
          value={formData.email}
          onChange={handleChange}
          required
          disabled={loading}
          icon={Mail}
        />

        <FormInput
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          value={formData.password}
          onChange={handleChange}
          required
          disabled={loading}
          icon={Lock}
          rightAction={
            <Link
              to="/forgot-password"
              className="text-slate-400 hover:text-violet-400 transition-colors font-medium"
            >
              Forgot password?
            </Link>
          }
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 ease-out hover:shadow-violet-500/40 hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin text-white" />
              <span>Logging in...</span>
            </>
          ) : (
            <>
              <span>Log in</span>
              <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>

        <div className="pt-2 text-center text-sm text-slate-400">
          New here?{' '}
          <Link
            to="/register"
            className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 hover:underline"
          >
            Create an account
          </Link>
        </div>
      </form>

      {showUnverifiedModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl border border-amber-500/30 bg-slate-900 p-6 text-center shadow-2xl shadow-amber-500/10 space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Mail className="h-7 w-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">
                Email Belum Diverifikasi
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Akun dengan email <span className="font-semibold text-amber-300">{formData.email}</span> belum diverifikasi. Silakan buka kotak masuk email Brevo Anda dan klik tautan aktivasi terlebih dahulu.
              </p>
            </div>

            <button
              onClick={() => setShowUnverifiedModal(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02]"
            >
              <span>Mengerti & Tutup</span>
            </button>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
