import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Feather, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function RegisterPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);

    if (password.length < 6) {
      setErrorMsg('Password minimal 6 karakter.');
      setSubmitting(false);
      return;
    }

    const { data, error } = await signUp({ email, password, fullName });

    if (error) {
      setErrorMsg(error.message || 'Gagal membuat akun.');
      setSubmitting(false);
      return;
    }

    if (data?.session) {
      navigate('/dashboard', { replace: true });
    } else {
      setSuccessMsg(
        'Akun berhasil dibuat! Jika konfirmasi email aktif, silakan cek inbox Anda sebelum masuk.'
      );
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-md mx-auto px-4 py-14">
      <div className="bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg p-8 book-spine">
        <div className="text-center mb-6">
          <div className="w-11 h-11 mx-auto rounded-md bg-[#C69749]/15 text-[#8B3A2B] flex items-center justify-center mb-3">
            <Feather className="w-6 h-6" />
          </div>
          <h1 className="font-book text-2xl font-bold text-[#1E1B18]">
            Buat Akun Kurator
          </h1>
          <p className="text-sm text-[#6B6157] mt-1">
            Mulai tambahkan dan kelola koleksi buku milik Anda.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 flex items-start gap-2 text-sm text-[#8B3A2B] bg-[#8B3A2B]/10 border border-[#8B3A2B]/20 rounded-md p-3">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="mb-4 flex items-start gap-2 text-sm text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md p-3">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#3B332C] mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Mis. Kevin Susanto"
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CCB8] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]/40 focus:border-[#8B3A2B]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#3B332C] mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CCB8] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]/40 focus:border-[#8B3A2B]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#3B332C] mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full px-3.5 py-2.5 rounded-md border border-[#D8CCB8] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]/40 focus:border-[#8B3A2B]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 rounded-md bg-[#8B3A2B] hover:bg-[#722F22] disabled:opacity-60 text-[#FFFDF9] font-medium text-sm transition-colors cursor-pointer"
          >
            {submitting ? 'Mendaftarkan...' : 'Daftar Akun'}
          </button>
        </form>

        <p className="text-center text-sm text-[#6B6157] mt-6">
          Sudah punya akun?{' '}
          <Link to="/login" className="text-[#8B3A2B] font-semibold hover:underline">
            Masuk di sini
          </Link>
        </p>
      </div>
    </section>
  );
}
