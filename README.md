# I am just a girl

A scrapbook-style website of my interests: art, books, fashion, food, movies, music, people, places and hobbies.

## Live site

**[Open the site](https://i-am-just-a-girl-qczzix2wk-jigglypufflazybabys-projects.vercel.app/)**

## What's inside

- A flip-able ID card, a vintage TV playing a home video, a tin full of keepsakes and lace-paper collage pieces
- A page for each interest, where entries are pinned like polaroids
- An "on rotation" section where songs become records you can hover over
- Everything is stored in a database, so new cards appear as soon as I add them

## Built with

- [Next.js](https://nextjs.org) and React
- Tailwind CSS plus a lot of custom CSS for the scrapbook look
- Postgres with [Drizzle ORM](https://orm.drizzle.team)
- Hosted on [Vercel](https://vercel.com)

## Run it yourself

1. Clone the repo and install packages:

   ```bash
   pnpm install
   ```

2. Create a file named `.env.local` with your own Postgres connection string:

   ```
   DATABASE_URL=your-connection-string-here
   ```

3. Create the tables, then start the site:

   ```bash
   pnpm drizzle-kit push
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000).

## About

Made by Riya Sudrik.
