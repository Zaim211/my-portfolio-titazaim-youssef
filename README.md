# Youssef Titazaim — Portfolio

Responsive React / Vite portfolio featuring three live personal projects:

- [SalonBook](https://salonbookmorocco.beauty) — beauty professionals and appointments.
- [Devisio](https://devisio.space) — quotes, invoices and business tools.
- [PadelMatch Maroc](https://padelmatchmaroc.online) — players, clubs and court bookings.

The homepage includes optimized screenshots of the public sites, earlier projects, education and the existing EmailJS contact integration. Original legacy components are retained.

## Development

`npm ci`, then `npm run dev`. Build with `npm run build` and inspect with `npm run preview`.

`npm run lint` includes legacy components with existing lint issues. Check the current homepage with `npx eslint src/App.jsx src/components/Contact.jsx --max-warnings 0`.

Vercel project: `my-portfolio-titazaim-youssef`. Build output: `dist`. Keep `.env*` and `.vercel` out of version control. No new paid services are introduced.
