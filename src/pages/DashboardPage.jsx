import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, BookOpen } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { formatRupiah } from '../lib/validators';
import BookFormModal from '../components/books/BookFormModal';

export default function DashboardPage() {
  const { user } = useAuth();
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

    const refreshBooks = async () => {
    if (!user?.id) return;

    const [{ data: catData }, { data: bookData }] = await Promise.all([
      supabase.from('categories').select('id, name').order('name'),
      supabase
        .from('books')
        .select('*, categories(name)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false }),
    ]);

    setCategories(catData ?? []);
    setBooks(bookData ?? []);
    setLoading(false);
  };

  useEffect(() => {
    if (!user?.id) return;

    let active = true;

    Promise.all([
      supabase.from('categories').select('id, name').order('name'),
      supabase
        .from('books')
        .select('*, categories(name)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false }),
    ]).then(([{ data: catData }, { data: bookData }]) => {
      if (!active) return;
      setCategories(catData ?? []);
      setBooks(bookData ?? []);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [user?.id]);


  useEffect(() => {
    if (!user?.id) return;

    let active = true;

    async function loadInitial() {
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

    loadInitial();

    return () => {
      active = false;
    };
  }, [user?.id]);

  const handleDelete = async (book) => {
    const ok = window.confirm(`Hapus buku "${book.title}" dari rak Anda?`);
    if (!ok) return;

    const { error } = await supabase
      .from('books')
      .delete()
      .eq('id', book.id)
      .eq('user_id', user.id);

    if (error) {
      alert(error.message || 'Gagal menghapus buku.');
      return;
    }
    refreshBooks();
  };

  const totalStock = books.reduce((sum, b) => sum + (b.stock ?? 0), 0);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-book text-3xl font-bold text-[#1E1B18]">
            Rak Buku Saya
          </h1>
          <p className="text-sm text-[#6B6157] mt-1">
            Kelola koleksi buku untuk akun{' '}
            <span className="font-medium text-[#1E1B18]">{user?.email}</span>
          </p>
        </div>

        <button
          onClick={() => {
            setEditingBook(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 bg-[#8B3A2B] hover:bg-[#722F22] text-[#FFFDF9] text-sm font-medium px-4 py-2.5 rounded-md shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Tambah Buku
        </button>
      </div>

      {/* Ringkasan */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <div className="bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg p-5">
          <p className="text-xs uppercase tracking-wider text-[#7A6F63]">
            Total Judul
          </p>
          <p className="font-book text-3xl font-bold text-[#1E1B18] mt-1">
            {books.length}
          </p>
        </div>
        <div className="bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg p-5">
          <p className="text-xs uppercase tracking-wider text-[#7A6F63]">
            Total Stok
          </p>
          <p className="font-book text-3xl font-bold text-[#1E1B18] mt-1">
            {totalStock}
          </p>
        </div>
        <div className="bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg p-5 col-span-2 sm:col-span-1">
          <p className="text-xs uppercase tracking-wider text-[#7A6F63]">
            Kategori Tersedia
          </p>
          <p className="font-book text-3xl font-bold text-[#1E1B18] mt-1">
            {categories.length}
          </p>
        </div>
      </div>

      {/* Daftar Buku */}
      <div className="bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-[#6B6157]">
            Memuat koleksi buku...
          </div>
        ) : books.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <BookOpen className="w-10 h-10 mx-auto text-[#B5A896]" />
            <p className="font-book text-lg text-[#1E1B18]">
              Rak buku Anda masih kosong
            </p>
            <p className="text-sm text-[#6B6157]">
              Klik tombol &ldquo;Tambah Buku&rdquo; untuk memasukkan koleksi pertama.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F7F3EA] text-[#5C534A] border-b border-[#E2D8C7]">
                <tr>
                  <th className="px-4 py-3 font-medium">Buku</th>
                  <th className="px-4 py-3 font-medium">Kategori</th>
                  <th className="px-4 py-3 font-medium">Harga</th>
                  <th className="px-4 py-3 font-medium">Stok</th>
                  <th className="px-4 py-3 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDE5D5]">
                {books.map((book) => (
                  <tr key={book.id} className="hover:bg-[#FAF7F2]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-14 rounded bg-[#EDE5D5] overflow-hidden shrink-0">
                          {book.cover_url ? (
                            <img
                              src={book.cover_url}
                              alt={book.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-[#9E9386]">
                              <BookOpen className="w-4 h-4" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-[#1E1B18]">
                            {book.title}
                          </p>
                          <p className="text-xs text-[#6B6157]">
                            {book.author} • {book.published_year}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#4A423A]">
                      {book.categories?.name ?? '-'}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#1E1B18]">
                      {formatRupiah(book.price)}
                    </td>
                    <td className="px-4 py-3 text-[#4A423A]">{book.stock}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setEditingBook(book);
                            setModalOpen(true);
                          }}
                          className="p-2 rounded-md text-[#4A423A] hover:bg-[#EDE5D5] cursor-pointer"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(book)}
                          className="p-2 rounded-md text-[#8B3A2B] hover:bg-[#8B3A2B]/10 cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <BookFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={refreshBooks}
        categories={categories}
        userId={user?.id}
        editingBook={editingBook}
      />
    </section>
  );
}
