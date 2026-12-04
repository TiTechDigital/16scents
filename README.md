# 16scents – Fragrance Showcase

A minimalist, Albanian-language showcase (vetrine) website for the 16scents fragrance collection, built with Next.js, TypeScript and Tailwind CSS.

This is **not an online shop**: there are no prices, carts, checkout, stock or orders. Visitors browse fragrances and their notes, read about the brand, and get in touch through the contact form.

## Pages

- `/` – hero and featured collection
- `/fragrances` – full catalogue with category filters
- `/product/[id]` – fragrance details, scent profile, reviews, related fragrances
- `/about`, `/journal`, `/contact`, `/policies`

## Admin (`/admin`)

Login-protected panel to manage fragrances (add, edit, hide/show, delete), site content, admin users and site settings.

## Data

Fragrances come from MongoDB when it is configured, otherwise from the built-in catalogue in `src/data/catalog.js`.

## Development

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```
