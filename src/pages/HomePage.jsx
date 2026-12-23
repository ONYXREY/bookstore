import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
      <p className="text-xs uppercase tracking-[0.2em] text-[#8B3A2B] font-semibold mb-3">
        Ruang Baca & Toko Buku
      </p>
      <h1 className="font-book text-4xl sm:text-5xl font-bold text-[#1E1B18] max-w-2xl mx-auto leading-tight">
        Temukan Lembar Cerita yang Menemani Hari Anda
      </h1>
      <p className="text-[#5C534A] max-w-xl mx-auto mt-4">
        Kurasi buku pilihan dari berbagai genre. Kelola rak buku Anda sendiri dengan mudah.
      </p>
      <div className="mt-8 flex items-center justify-center gap-4">
        <Link
          to="/books"
          className="px-6 py-2.5 rounded-md bg-[#8B3A2B] hover:bg-[#722F22] text-[#FFFDF9] font-medium text-sm transition-colors"
        >
          Jelajahi Katalog
        </Link>
        <Link
          to="/dashboard"
          className="px-6 py-2.5 rounded-md border border-[#8B3A2B]/40 text-[#8B3A2B] hover:bg-[#8B3A2B]/5 font-medium text-sm transition-colors"
        >
          Buka Rak Saya
        </Link>
      </div>
    </section>
  );
}
