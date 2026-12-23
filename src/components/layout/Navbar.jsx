import { Link, NavLink, useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, User } from 'lucide-react';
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
          <div className="w-9 h-9 rounded-md bg-[#8B3A2B] text-[#FFFDF9] flex items-center justify-center shadow-sm group-hover:bg-[#722F22] transition-colors shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24">
	<path d="M0 0h24v24H0z" fill="none" />
	<g fill="none">
		<path fill="currentColor" d="M18.84 14.92V5.84c0-.9 0-1.36.22-1.63a1 1 0 0 1 .45-.32c.33-.12.76.04 1.61.34c.46.16.68.24.84.4a1 1 0 0 1 .2.29c.1.2.1.44.1.92v11.93c0 1.26 0 1.9-.35 2.2s-1.03.2-2.4-.01a16 16 0 0 0-6.33.3c-.58.14-1.18-.3-1.18-.9c0-.36.23-.69.58-.81l4.92-1.74c.65-.23.97-.34 1.16-.6s.18-.6.18-1.29" opacity=".2" />
		<path fill="currentColor" d="m9.03 3.58l1.64.58c.64.23.96.35 1.15.6c.18.26.18.6.18 1.29v11.72c0 1.26 0 1.9-.35 2.2s-1.03.2-2.4-.01a16 16 0 0 0-4.76 0c-1.37.2-2.05.3-2.4 0s-.35-.93-.35-2.19V6.02c0-.85 0-1.27.25-1.55c.26-.29.67-.34 1.51-.44l4.61-.56c.24-.02.35-.04.47-.03s.22.06.45.14" opacity=".2" />
		<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6.87 3.12c2.2 0 3.65.59 4.43 1.03c.28.16.43.24.56.48s.14.44.14.86v12.25c0 1.27 0 1.9-.37 2.2s-1.04.17-2.38-.1c-.77-.16-1.6-.28-2.38-.28s-1.6.12-2.38.27c-1.34.28-2.01.41-2.38.11s-.37-.93-.37-2.2V6.35c0-.82 0-1.24.34-1.74s.6-.62 1.14-.83a10 10 0 0 1 3.65-.66m12.25.23c1.14.2 1.94.53 2.44.81c.28.15.42.23.56.47s.14.44.14.85v12.26c0 1.27 0 1.9-.37 2.2s-1.04.17-2.38-.1c-.77-.16-1.61-.28-2.38-.28c-.97 0-2.04.18-2.95.4c-.81.19-1.21.29-1.47.2a1 1 0 0 1-.57-.44c-.14-.24-.14-.62-.14-1.4" />
		<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11.99 5.07s.5-2.14 3.24-3.2a8 8 0 0 1 2.75-.61c.37 0 .55 0 .84.29c.3.29.3.55.3 1.07v11.67c0 1.1 0 1.64-.22 1.9c-.22.28-.91.44-2.3.75q-.54.12-1.17.35a5.2 5.2 0 0 0-2.93 2.77" />
	</g>
</svg>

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
