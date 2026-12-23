import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { formatRupiah } from '../lib/validators';
import BookDetailModal from '../components/books/BookDetailModal';

export default function CatalogPage() {
  const { user, loading: authLoading } = useAuth();
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadCatalog() {
      if (authLoading) return;

      if (!user?.id) {
        if (active) {
          setBooks([]);
          setLoading(false);
        }
        return;
      }

      setLoading(true);

      const [{ data: catData }, { data: bookData }] = await Promise.all([
        supabase.from('categories').select('id, name').order('name'),
        supabase
          .from('books')
          .select('*, categories(name)')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false }),
      ]);

      if (!active) return;
      setCategories(catData ?? []);
      setBooks(bookData ?? []);
      setLoading(false);
    }

    loadCatalog();

    return () => {
      active = false;
    };
  }, [user?.id, authLoading]);

  const filteredBooks = books.filter((book) => {
    const matchCategory =
      selectedCategory === 'all' || book.category_id === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });

  if (authLoading) {
    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <p className="text-center text-sm text-[#6B6157]">
          Memuat katalog...
        </p>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center py-16 bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg space-y-3">
          <BookOpen className="w-10 h-10 mx-auto text-[#B5A896]" />
          <h1 className="font-book text-2xl font-bold text-[#1E1B18]">
            Katalog Pribadi
          </h1>
          <p className="text-sm text-[#6B6157]">
            Silakan login terlebih dahulu untuk melihat koleksi buku milik akun Anda.
          </p>
          <div className="pt-2">
            <Link
              to="/login"
              className="inline-flex items-center px-5 py-2.5 rounded-md text-sm font-medium bg-[#8B3A2B] hover:bg-[#722F22] text-[#FFFDF9]"
            >
              Masuk ke Akun
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div>
        <h1 className="font-book text-3xl font-bold text-[#1E1B18]">
          Katalog Buku
        </h1>
        <p className="text-sm text-[#6B6157] mt-1">
          Menampilkan koleksi buku milik{' '}
          <span className="font-medium text-[#1E1B18]">{user.email}</span>. Klik salah satu buku untuk melihat detailnya.
        </p>
      </div>

      {/* Filter & Pencarian */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8C8073] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul buku atau nama penulis..."
            className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#D8CCB8] bg-[#FFFDF9] text-sm focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]/40 focus:border-[#8B3A2B]"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2.5 rounded-md border border-[#D8CCB8] bg-[#FFFDF9] text-sm focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]/40"
        >
          <option value="all">Semua Kategori</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Grid Buku */}
      {loading ? (
        <p className="text-center py-12 text-sm text-[#6B6157]">
          Memuat katalog...
        </p>
      ) : filteredBooks.length === 0 ? (
        <div className="text-center py-16 bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg space-y-2">
          <BookOpen className="w-10 h-10 mx-auto text-[#B5A896]" />
          <p className="font-book text-lg text-[#1E1B18]">
            Buku tidak ditemukan
          </p>
          <p className="text-sm text-[#6B6157]">
            Tambahkan buku di Dashboard atau ubah kata kunci pencarian.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredBooks.map((book) => (
            <button
              key={book.id}
              type="button"
              onClick={() => setSelectedBook(book)}
              className="group text-left bg-[#FFFDF9] border border-[#E2D8C7] hover:border-[#8B3A2B] rounded-lg overflow-hidden flex flex-col hover:shadow-md transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]/40"
            >
              <div className="aspect-[3/4] w-full bg-[#EDE5D5] overflow-hidden">
                {book.cover_url ? (
                  <img
                    src={book.cover_url}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#9E9386]">
                    <BookOpen className="w-10 h-10" />
                  </div>
                )}
              </div>
              <div className="p-4 flex-1 w-full flex flex-col">
                <span className="text-[11px] uppercase tracking-wider text-[#8B3A2B] font-semibold">
                  {book.categories?.name ?? 'Umum'}
                </span>
                <h2 className="font-book text-lg font-bold text-[#1E1B18] mt-1 line-clamp-2 group-hover:text-[#8B3A2B] transition-colors">
                  {book.title}
                </h2>
                <p className="text-xs text-[#6B6157] mt-0.5">{book.author}</p>
                <div className="mt-auto pt-3 flex items-center justify-between border-t border-[#F0E8DA]">
                  <span className="font-semibold text-sm text-[#1E1B18]">
                    {formatRupiah(book.price)}
                  </span>
                  <span className="text-xs text-[#6B6157]">
                    Stok: {book.stock}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      <BookDetailModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
      />
    </section>
  );
}
