import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Loader2, MailCheck, ArrowRight } from 'lucide-react';
import AuthLayout from '../components/auth/auth-layout';
import { authApi } from '../services/api';

export default function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token') || '';

  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function verifyToken() {
      if (!token) {
        if (isMounted) {
          setStatus('error');
          setErrorMessage('Token verifikasi tidak ditemukan pada URL.');
        }
        return;
      }

      try {
        const res = await authApi.verifyEmail(token);
        if (isMounted) {
          setStatus('success');
          setUserData(res?.data || null);
        }
      } catch (err) {
        if (isMounted) {
          setStatus('error');
          setErrorMessage(
            err.message || 'Verifikasi email gagal atau token sudah kedaluwarsa.'
          );
        }
      }
    }

    verifyToken();

    return () => {
      isMounted = false;
    };
  }, [token]);

  return (
    <AuthLayout
      title="Verifikasi Email"
      subtitle="Aktivasi akun Anda agar dapat login dan menggunakan Chatbot AI."
    >
      {status === 'loading' && (
        <div className="py-8 space-y-5 text-center animate-fadeIn">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 border border-violet-500/30 text-violet-400">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">
              Sedang Memverifikasi Email...
            </h3>
            <p className="text-xs text-slate-400">
              Mohon tunggu sebentar, kami sedang memvalidasi token dari email Anda.
            </p>
          </div>
        </div>
      )}

      {status === 'success' && (
        <div className="space-y-6 text-center animate-fadeIn">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-500/10">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">
              Email Berhasil Diverifikasi! 🎉
            </h3>
            <p className="text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
              Selamat{userData?.name ? ` ${userData.name}` : ''}! Akun Anda kini aktif dan siap digunakan.
            </p>
          </div>

          <button
            onClick={() => navigate('/login')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:-translate-y-0.5"
          >
            <span>Login Sekarang</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {status === 'error' && (
        <div className="space-y-6 text-center animate-fadeIn">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 shadow-lg shadow-rose-500/10">
            <AlertCircle className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">
              Verifikasi Gagal
            </h3>
            <p className="text-sm text-rose-300 max-w-sm mx-auto leading-relaxed">
              {errorMessage}
            </p>
          </div>

          <div className="pt-2">
            <Link
              to="/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
            >
              Kembali ke Halaman Login
            </Link>
          </div>
        </div>
      )}
    </AuthLayout>
  );
}
