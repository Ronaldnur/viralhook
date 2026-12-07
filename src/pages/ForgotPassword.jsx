import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../components/auth/auth-layout';
import FormInput from '../components/auth/form-input';
import { authApi } from '../services/api';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Silakan masukkan alamat email Anda.');
      return;
    }

    setLoading(true);
    try {
      await authApi.forgotPassword({ email });
      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Gagal mengirim tautan reset password. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Lupa Password?"
      subtitle="Masukkan email Anda dan kami akan mengirimkan link reset password."
    >
      {success ? (
        <div className="space-y-6 text-center animate-fadeIn">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-500/10">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Email Terkirim!</h3>
            <p className="text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
              Jika email <span className="text-violet-300 font-semibold">{email}</span> terdaftar, link untuk mereset password telah dikirimkan via Brevo.
            </p>
          </div>

          <Link
            to="/login"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:-translate-y-0.5"
          >
            <span>Kembali ke Login</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      ) : (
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
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            required
            disabled={loading}
            icon={Mail}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 ease-out hover:shadow-violet-500/40 hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin text-white" />
                <span>Mengirim Link...</span>
              </>
            ) : (
              <>
                <span>Kirim Link Reset Password</span>
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>

          <div className="pt-2 text-center text-sm text-slate-400">
            Ingat password Anda?{' '}
            <Link
              to="/login"
              className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400 hover:underline"
            >
              Kembali ke Login
            </Link>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}
