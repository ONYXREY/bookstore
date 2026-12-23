import { useState } from 'react';
import { X, Upload, Image as ImageIcon, AlertCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { bookSchema, createSlug } from '../../lib/validators';

function getInitialForm(editingBook, categories) {
  const currentYear = String(new Date().getFullYear());

  if (editingBook) {
    return {
      title: editingBook.title ?? '',
      author: editingBook.author ?? '',
      category_id: editingBook.category_id ?? '',
      price: String(editingBook.price ?? ''),
      stock: String(editingBook.stock ?? 0),
      published_year: String(editingBook.published_year ?? currentYear),
      description: editingBook.description ?? '',
    };
  }

  return {
    title: '',
    author: '',
    category_id: categories[0]?.id ?? '',
    price: '',
    stock: '1',
    published_year: currentYear,
    description: '',
  };
}

export default function BookFormModal({
  isOpen,
  onClose,
  onSuccess,
  categories,
  userId,
  editingBook,
}) {
  if (!isOpen) return null;

  return (
    <BookFormContent
      key={editingBook?.id ?? 'new'}
      onClose={onClose}
      onSuccess={onSuccess}
      categories={categories}
      userId={userId}
      editingBook={editingBook}
    />
  );
}

function BookFormContent({
  onClose,
  onSuccess,
  categories,
  userId,
  editingBook,
}) {
  const [form, setForm] = useState(() => getInitialForm(editingBook, categories));
  const [coverFile, setCoverFile] = useState(null);
  const [coverPreview, setCoverPreview] = useState(editingBook?.cover_url ?? '');
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setServerError('File sampul harus berupa gambar (JPG/PNG/WEBP).');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setServerError('Ukuran gambar maksimal 2 MB.');
      return;
    }

    setServerError('');
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const uploadCover = async (file) => {
    const ext = file.name.split('.').pop();
    const filePath = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from('book-covers')
      .upload(filePath, file, { upsert: false });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage.from('book-covers').getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFieldErrors({});
    setServerError('');

    const parsed = bookSchema.safeParse(form);
    if (!parsed.success) {
      const errs = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (!errs[key]) errs[key] = issue.message;
      }
      setFieldErrors(errs);
      return;
    }

    setSubmitting(true);
    try {
      let coverUrl = editingBook?.cover_url ?? null;
      if (coverFile) {
        coverUrl = await uploadCover(coverFile);
      }

      const payload = {
        title: parsed.data.title,
        author: parsed.data.author,
        category_id: parsed.data.category_id,
        price: parsed.data.price,
        stock: parsed.data.stock,
        published_year: parsed.data.published_year,
        description: parsed.data.description || null,
        cover_url: coverUrl,
      };

      if (editingBook) {
        const { error } = await supabase
          .from('books')
          .update(payload)
          .eq('id', editingBook.id)
          .eq('user_id', userId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from('books').insert({
          ...payload,
          slug: createSlug(parsed.data.title),
          user_id: userId,
        });
        if (error) throw error;
      }

      onSuccess();
      onClose();
    } catch (err) {
      setServerError(err.message || 'Gagal menyimpan data buku.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-3.5 py-2 rounded-md border border-[#D8CCB8] bg-[#FAF7F2] text-sm focus:outline-none focus:ring-2 focus:ring-[#8B3A2B]/40 focus:border-[#8B3A2B]';

  return (
    <div className="fixed inset-0 z-50 bg-[#1E1B18]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2D8C7] sticky top-0 bg-[#FFFDF9]">
          <h2 className="font-book text-xl font-bold text-[#1E1B18]">
            {editingBook ? 'Edit Buku' : 'Tambah Buku Baru'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-[#EDE5D5] text-[#5C534A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {serverError && (
            <div className="flex items-start gap-2 text-sm text-[#8B3A2B] bg-[#8B3A2B]/10 border border-[#8B3A2B]/20 rounded-md p-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          )}

          {/* Upload Cover */}
          <div className="flex flex-col sm:flex-row items-start gap-4 p-4 rounded-md bg-[#F7F3EA] border border-dashed border-[#CBBBA0]">
            <div className="w-24 h-32 rounded bg-[#EDE5D5] border border-[#D8CCB8] overflow-hidden flex items-center justify-center shrink-0">
              {coverPreview ? (
                <img
                  src={coverPreview}
                  alt="Preview sampul"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ImageIcon className="w-8 h-8 text-[#9E9386]" />
              )}
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#1E1B18]">Sampul Buku</p>
              <p className="text-xs text-[#6B6157]">
                Format JPG, PNG, atau WEBP. Maksimal 2 MB.
              </p>
              <label className="inline-flex items-center gap-2 text-xs font-medium bg-[#FFFDF9] border border-[#D8CCB8] hover:border-[#8B3A2B] px-3 py-1.5 rounded-md cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5 text-[#8B3A2B]" />
                Pilih Gambar
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#3B332C] mb-1">
                Judul Buku *
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Mis. Laut Bercerita"
                className={inputClass}
              />
              {fieldErrors.title && (
                <p className="text-xs text-[#8B3A2B] mt-1">{fieldErrors.title}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#3B332C] mb-1">
                Penulis *
              </label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                placeholder="Mis. Leila S. Chudori"
                className={inputClass}
              />
              {fieldErrors.author && (
                <p className="text-xs text-[#8B3A2B] mt-1">{fieldErrors.author}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#3B332C] mb-1">
                Kategori *
              </label>
              <select
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className={inputClass}
              >
                <option value="">-- Pilih Kategori --</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {fieldErrors.category_id && (
                <p className="text-xs text-[#8B3A2B] mt-1">{fieldErrors.category_id}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#3B332C] mb-1">
                Tahun Terbit *
              </label>
              <input
                type="number"
                value={form.published_year}
                onChange={(e) => setForm({ ...form, published_year: e.target.value })}
                className={inputClass}
              />
              {fieldErrors.published_year && (
                <p className="text-xs text-[#8B3A2B] mt-1">{fieldErrors.published_year}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#3B332C] mb-1">
                Harga (Rp) *
              </label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="85000"
                className={inputClass}
              />
              {fieldErrors.price && (
                <p className="text-xs text-[#8B3A2B] mt-1">{fieldErrors.price}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#3B332C] mb-1">
                Stok *
              </label>
              <input
                type="number"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className={inputClass}
              />
              {fieldErrors.stock && (
                <p className="text-xs text-[#8B3A2B] mt-1">{fieldErrors.stock}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#3B332C] mb-1">
              Sinopsis / Deskripsi
            </label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Ceritakan singkat isi buku ini..."
              className={inputClass}
            />
            {fieldErrors.description && (
              <p className="text-xs text-[#8B3A2B] mt-1">{fieldErrors.description}</p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-[#E2D8C7]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md text-sm font-medium text-[#5C534A] hover:bg-[#EDE5D5] cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 rounded-md text-sm font-medium bg-[#8B3A2B] hover:bg-[#722F22] disabled:opacity-60 text-[#FFFDF9] cursor-pointer"
            >
              {submitting
                ? 'Menyimpan...'
                : editingBook
                ? 'Simpan Perubahan'
                : 'Tambah Buku'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
