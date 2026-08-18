# Prisma Practice — Vote Endpoint

Practice exercise (TypeScript + Express + Prisma). You'll finish a small voting
API that ties together the second half of the module: a **single PrismaClient**
(one connection pool), an atomic **`$transaction`**, **raw SQL**, and
**structured error handling** — all behind a real Express route.

## What you'll write

Only `src/routes/posts.ts` — two handlers:

- `POST /posts/:id/vote` — bump the post score **and** insert a Vote row inside a
  `$transaction`; map Prisma error codes to HTTP status (P2002→409, P2025→404).
- `GET /posts/results` — a leaderboard via `prisma.$queryRaw`.

Everything else (schema, seed, app wiring, the shared client) is done for you.

## Setup

```bash
npm install
cp .env.example .env          # then edit .env with your PostgreSQL URL
npx prisma migrate dev --name init
npm run seed
```

## Run & test

```bash
npm run dev                   # starts http://localhost:3000
```

```bash
# first vote (201), duplicate (409), missing post (404), bad id (400)
curl -X POST localhost:3000/posts/1/vote -H 'Content-Type: application/json' -d '{"userId":7}'
curl -X POST localhost:3000/posts/1/vote -H 'Content-Type: application/json' -d '{"userId":7}'
curl -X POST localhost:3000/posts/999/vote -H 'Content-Type: application/json' -d '{"userId":7}'
curl localhost:3000/posts/results
```

## Submit

One **PDF** showing your `src/routes/posts.ts` and terminal output proving a
successful vote, a duplicate (409), a missing post (404), and the results list.
PDF only — no images or zip files.
