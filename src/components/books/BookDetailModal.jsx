import { useEffect } from 'react';
import { X, BookOpen, Calendar, Layers, Hash } from 'lucide-react';
import { formatRupiah } from '../../lib/validators';

export default function BookDetailModal({ book, onClose }) {
  useEffect(() => {
    if (!book) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [book, onClose]);

  if (!book) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#1E1B18]/65 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FFFDF9] border border-[#E2D8C7] rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2D8C7] sticky top-0 bg-[#FFFDF9] z-10">
          <span className="text-xs uppercase tracking-wider font-semibold text-[#8B3A2B]">
            {book.categories?.name ?? 'Umum'}
          </span>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-[#EDE5D5] text-[#5C534A] cursor-pointer"
            title="Tutup"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-12 gap-6">
          <div className="sm:col-span-5">
            <div className="aspect-[3/4] rounded-md bg-[#EDE5D5] border border-[#E2D8C7] overflow-hidden">
              {book.cover_url ? (
                <img
                  src={book.cover_url}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[#9E9386]">
                  <BookOpen className="w-12 h-12" />
                </div>
              )}
            </div>
          </div>

          <div className="sm:col-span-7 flex flex-col space-y-4">
            <div>
              <h2 className="font-book text-2xl font-bold text-[#1E1B18] leading-snug">
                {book.title}
              </h2>
              <p className="text-sm text-[#6B6157] mt-1">
                Penulis: <span className="font-medium text-[#1E1B18]">{book.author}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 bg-[#F7F3EA] border border-[#E6DEC9] rounded-md p-3.5 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#7A6F63]">
                  Harga
                </p>
                <p className="font-semibold text-[#1E1B18] mt-0.5">
                  {formatRupiah(book.price)}
                </p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#7A6F63]">
                  Ketersediaan
                </p>
                <p className="font-semibold text-[#1E1B18] mt-0.5">
                  {book.stock > 0 ? `${book.stock} eksemplar` : 'Habis'}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#5C534A]">
                <Calendar className="w-3.5 h-3.5 text-[#8B3A2B]" />
                <span>Terbit {book.published_year ?? '-'}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-[#5C534A]">
                <Layers className="w-3.5 h-3.5 text-[#8B3A2B]" />
                <span>{book.categories?.name ?? 'Umum'}</span>
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-wider font-semibold text-[#7A6F63] mb-1.5">
                Sinopsis / Keterangan
              </h3>
              <p className="text-sm text-[#3B332C] leading-relaxed whitespace-pre-line">
                {book.description?.trim()
                  ? book.description
                  : 'Belum ada keterangan tambahan untuk buku ini.'}
              </p>
            </div>

            {book.slug && (
              <div className="pt-3 border-t border-[#EDE5D5] flex items-center gap-1.5 text-xs text-[#8C8073]">
                <Hash className="w-3.5 h-3.5" />
                <span className="truncate">{book.slug}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
