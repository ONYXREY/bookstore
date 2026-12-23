import { z } from 'zod';

export const bookSchema = z.object({
  title: z.string().trim().min(2, 'Judul minimal 2 karakter').max(140),
  author: z.string().trim().min(2, 'Nama penulis minimal 2 karakter').max(100),
  category_id: z.string().uuid('Pilih kategori yang valid'),
  price: z.coerce.number().int().min(0, 'Harga tidak boleh minus'),
  stock: z.coerce.number().int().min(0, 'Stok tidak boleh minus'),
  published_year: z.coerce
    .number()
    .int()
    .min(1400, 'Tahun terbit tidak valid')
    .max(2100, 'Tahun terbit tidak valid'),
  description: z.string().trim().min(10, 'Sinopsis minimal 10 karakter').max(2000),
  cover_url: z.string().url('URL sampul tidak valid'),
});
