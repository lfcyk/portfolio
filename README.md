# Willa Waliyadin – Portfolio

Personal portfolio site, in English and Japanese. Live at **https://lfcyk.vercel.app**.

It covers experience, education and awards, projects, skills and contact details, with a dark/light theme toggle and an EN/JP language toggle. `/en` opens in English and `/jp` opens in Japanese.

## Stack

- [Next.js](https://nextjs.org/) (app router) and React
- [Tailwind CSS](https://tailwindcss.com/) with [daisyUI](https://daisyui.com/) and a few [shadcn/ui](https://ui.shadcn.com/) components
- Deployed on [Vercel](https://vercel.com/)

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things live

- `src/app/` – the page and the `/en` and `/jp` routes
- `src/components/` – one folder per section; the English and Japanese text sits inline in each component
- `src/images/` – logos, project thumbnails and section backgrounds
- `public/files/` – resume and project slides
