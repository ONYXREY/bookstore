import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, AlertCircle } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    const { error } = await signIn({ email, password });

    if (error) {
      setErrorMsg(error.message || 'Email atau password tidak sesuai.');
      setSubmitting(false);
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <section className="max-w-md mx-auto px-4 py-14">
      <div className="bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg p-8 book-spine">
        <div className="text-center mb-6">
          <div className="w-11 h-11 mx-auto rounded-md bg-[#8B3A2B]/10 text-[#8B3A2B] flex items-center justify-center mb-3">
            <BookOpen className="w-6 h-6" />
          </div>
          <h1 className="font-book text-2xl font-bold text-[#1E1B18]">
            Masuk ke PustakaLoka
          </h1>
          <p className="text-sm text-[#6B6157] mt-1">
            Lanjutkan mengelola rak buku dan koleksi Anda.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 flex items-start gap-2 text-sm text-[#8B3A2B] bg-[#8B3A2B]/10 border border-[#8B3A2B]/20 rounded-md p-3">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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
            {submitting ? 'Memproses...' : 'Masuk'}
          </button>
        </form>

        <p className="text-center text-sm text-[#6B6157] mt-6">
          Belum punya akun?{' '}
          <Link to="/register" className="text-[#8B3A2B] font-semibold hover:underline">
            Daftar di sini
          </Link>
        </p>
      </div>
    </section>
  );
}
