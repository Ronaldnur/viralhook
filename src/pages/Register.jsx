import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';
import AuthLayout from '../components/auth/auth-layout';
import FormInput from '../components/auth/form-input';
import { authApi } from '../services/api';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const [showVerifyModal, setShowVerifyModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in your name, email, and password.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      const response = await authApi.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      // Save user profile info for sidebar display
      localStorage.setItem(
        'viralhook_user',
        JSON.stringify({
          name: response?.data?.name || formData.name,
          email: response?.data?.email || formData.email,
        })
      );

      // Tampilkan pop-up modal verifikasi email
      setShowVerifyModal(true);
    } catch (err) {
      setError(err.message || 'Failed to register account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start with 10 free credits — no card required."
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-300 flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <FormInput
          label="Full Name"
          name="name"
          type="text"
          placeholder="Ronald Nur"
          value={formData.name}
          onChange={handleChange}
          required
          disabled={loading}
          icon={User}
        />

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
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 ease-out hover:shadow-violet-500/40 hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin text-white" />
              <span>Creating account...</span>
            </>
          ) : (
            <>
              <span>Create account</span>
              <ArrowRight className="h-5 w-5" />
            </>
          )}
        </button>

        <div className="pt-2 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 hover:underline"
          >
            Log in
          </Link>
        </div>
      </form>

      {showVerifyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl border border-violet-500/30 bg-slate-900 p-6 text-center shadow-2xl shadow-violet-500/20 space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 border border-violet-500/30 text-violet-400">
              <Mail className="h-7 w-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white">
                Verifikasi Email Diperlukan
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Akun berhasil dibuat! Kami telah mengirimkan tautan aktivasi ke{' '}
                <span className="font-semibold text-violet-300">{formData.email}</span>. Silakan periksa kotak masuk email Brevo Anda untuk memverifikasi akun sebelum login.
              </p>
            </div>

            <button
              onClick={() => navigate('/login')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:scale-[1.02]"
            >
              <span>Mengerti & Menuju Login</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
