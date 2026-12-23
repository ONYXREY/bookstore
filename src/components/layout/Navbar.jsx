import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, LogOut, LayoutDashboard, User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors pb-1 border-b-2 ${
      isActive
        ? 'border-[#8B3A2B] text-[#8B3A2B]'
        : 'border-transparent text-[#4A423A] hover:text-[#1E1B18]'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#F7F3EA]/95 backdrop-blur border-b border-[#E2D8C7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-md bg-[#8B3A2B] text-[#FFFDF9] flex items-center justify-center shadow-sm group-hover:bg-[#722F22] transition-colors">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <span className="font-book text-xl font-bold tracking-tight text-[#1E1B18] block">
              PustakaLoka
            </span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A6F63] block -mt-0.5">
              Toko & Kurasi Buku
            </span>
          </div>
        </Link>

        {/* Menu Navigasi */}
        <nav className="hidden sm:flex items-center gap-6">
          <NavLink to="/" className={navLinkClass} end>
            Beranda
          </NavLink>
          <NavLink to="/books" className={navLinkClass}>
            Katalog
          </NavLink>
          {user && (
            <NavLink to="/dashboard" className={navLinkClass}>
              Rak Saya
            </NavLink>
          )}
        </nav>

        {/* Aksi Auth */}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E1B18] bg-[#EDE5D5] hover:bg-[#E2D8C7] px-3 py-1.5 rounded-md transition-colors"
              >
                <LayoutDashboard className="w-4 h-4 text-[#8B3A2B]" />
                <span className="hidden md:inline">Dashboard</span>
              </Link>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8B3A2B] border border-[#8B3A2B]/30 hover:bg-[#8B3A2B] hover:text-[#FFFDF9] px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                title="Keluar"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Keluar</span>
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A423A] hover:text-[#1E1B18] px-3 py-1.5"
              >
                <User className="w-4 h-4" />
                Masuk
              </Link>
              <Link
                to="/register"
                className="text-sm font-medium bg-[#8B3A2B] hover:bg-[#722F22] text-[#FFFDF9] px-4 py-2 rounded-md shadow-sm transition-colors"
              >
                Daftar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
