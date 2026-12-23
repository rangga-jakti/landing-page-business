# Brewhaus - Specialty Coffee

Landing page untuk kedai kopi Brewhaus di Jakarta Selatan, dibangun dengan
Next.js App Router dan Tailwind CSS. Halaman tunggal berisi hero, tentang,
menu dengan tab kategori, testimoni, kontak, dan footer.

Live demo: https://landing-page-business-nine.vercel.app

## Fitur

- Hero section dengan animasi reveal saat scroll
- Menu 10 item dalam 3 kategori: Espresso Bar, Pour Over, dan Food
- Data menu terpusat di `lib/menu.js`
- Testimoni pelanggan
- Info kontak dan jam operasional
- Responsif untuk mobile dan desktop

## Tech Stack

- Next.js 14 (App Router)
- React 18
- Tailwind CSS 3

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Tes dan Build

```bash
npm test
npm run lint
npm run build
```

Tes memakai `node:test` bawaan Node.js dan memeriksa struktur serta format
harga data menu di `lib/menu.js`. CI di `.github/workflows/ci.yml` menjalankan
tes, lint, dan build pada setiap push dan pull request.

## Struktur

- `app/` - layout dan halaman utama
- `components/` - Navbar, Hero, About, Menu, Testimonials, Contact, Footer
- `lib/menu.js` - data menu per kategori
- `tests/` - tes data menu

## License

MIT. Lihat file [LICENSE](LICENSE).
