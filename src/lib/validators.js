import { z } from 'zod';

export const bookSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, 'Judul buku minimal 2 karakter')
    .max(120, 'Judul buku maksimal 120 karakter'),
  author: z
    .string()
    .trim()
    .min(2, 'Nama penulis minimal 2 karakter')
    .max(100, 'Nama penulis maksimal 100 karakter'),
  category_id: z.string().min(1, 'Pilih kategori buku'),
  price: z.coerce
    .number({ invalid_type_error: 'Harga harus berupa angka' })
    .min(0, 'Harga tidak boleh negatif'),
  stock: z.coerce
    .number({ invalid_type_error: 'Stok harus berupa angka' })
    .int('Stok harus bilangan bulat')
    .min(0, 'Stok tidak boleh negatif'),
  published_year: z.coerce
    .number({ invalid_type_error: 'Tahun terbit harus berupa angka' })
    .int()
    .min(1800, 'Tahun terbit minimal 1800')
    .max(new Date().getFullYear() + 1, 'Tahun terbit tidak valid'),
  description: z
    .string()
    .trim()
    .max(1000, 'Deskripsi maksimal 1000 karakter')
    .optional()
    .or(z.literal('')),
});

export function createSlug(text) {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base}-${suffix}`;
}

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount ?? 0);
}
