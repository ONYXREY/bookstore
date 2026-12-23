import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#1E1B18] text-[#EDE5D5] mt-16 border-t-4 border-[#8B3A2B]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-5 h-5 text-[#C69749]" />
          <span className="font-book text-lg font-semibold">PustakaLoka</span>
        </div>

        <div className="flex items-center gap-6 text-sm text-[#C8BEB0]">
          <Link to="/" className="hover:text-[#FFFDF9] transition-colors">
            Beranda
          </Link>
          <Link to="/books" className="hover:text-[#FFFDF9] transition-colors">
            Katalog Buku
          </Link>
          <Link to="/dashboard" className="hover:text-[#FFFDF9] transition-colors">
            Rak Saya
          </Link>
        </div>

        <p className="text-xs text-[#9E9386]">
          © {new Date().getFullYear()} PustakaLoka — Ruang Kurasi Buku
        </p>
      </div>
    </footer>
  );
}
