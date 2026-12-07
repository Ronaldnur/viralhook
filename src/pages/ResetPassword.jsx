import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Lock, ArrowRight, Loader2, AlertCircle, CheckCircle2, KeyRound } from 'lucide-react';
import AuthLayout from '../components/auth/auth-layout';
import FormInput from '../components/auth/form-input';
import { authApi } from '../services/api';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Tangkap token dari parameter URL (/reset-password?token=...)
  const token = searchParams.get('token') || '';

  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) {
      setError('Token reset password tidak ditemukan pada URL. Pastikan Anda membuka tautan resmi dari email Brevo.');
    }
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error && token) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validasi keberadaan token
    if (!token) {
      setError('Token reset password tidak valid atau hilang.');
      return;
    }

    // Validasi panjang password
    if (formData.newPassword.length < 6) {
      setError('Password baru minimal terdiri dari 6 karakter.');
      return;
    }

    // Validasi kesamaan input password
    if (formData.newPassword !== formData.confirmPassword) {
      setError('Konfirmasi password tidak cocok dengan password baru.');
      return;
    }

    setLoading(true);
    try {
      // Mengirim POST request ke endpoint reset password
      await authApi.resetPassword({
        token,
        newPassword: formData.newPassword,
      });

      setSuccess(true);
    } catch (err) {
      setError(err.message || 'Gagal mereset password. Token mungkin sudah kadaluarsa.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Buat password baru untuk mengamankan akun Anda."
    >
      {success ? (
        <div className="space-y-6 text-center animate-fadeIn">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-500/10">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">
              Password Berhasil Diubah!
            </h3>
            <p className="text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
              Password akun Anda telah sukses diperbarui. Silakan masuk kembali menggunakan password baru Anda.
            </p>
          </div>

          <button
            onClick={() => navigate('/login')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:-translate-y-0.5"
          >
            <span>Ke Halaman Login</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-xs text-rose-300 flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-400 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {!token && !error && (
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-300 flex items-center gap-2.5">
              <KeyRound className="h-4 w-4 shrink-0 text-amber-400" />
              <span>Memeriksa parameter token dari tautan email...</span>
            </div>
          )}

          <FormInput
            label="Password Baru"
            name="newPassword"
            type="password"
            placeholder="Minimal 6 karakter"
            value={formData.newPassword}
            onChange={handleChange}
            required
            disabled={loading || !token}
            icon={Lock}
          />

          <FormInput
            label="Konfirmasi Password Baru"
            name="confirmPassword"
            type="password"
            placeholder="Ulangi password baru Anda"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            disabled={loading || !token}
            icon={Lock}
          />

          <button
            type="submit"
            disabled={loading || !token}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 ease-out hover:shadow-violet-500/40 hover:-translate-y-0.5 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin text-white" />
                <span>Menyimpan Password...</span>
              </>
            ) : (
              <>
                <span>Simpan Password Baru</span>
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
