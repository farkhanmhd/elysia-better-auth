# Elysia with Bun runtime

## Getting Started

To get started with this template, simply paste this command into your terminal:

```bash
bun install
```

## Environment Variables

Update env using .env.example file

## Database Migrations

Run this command:

```bash
npx @better-auth/cli@latest generate --output src/db/schema/auth2.ts

bunx --bun drizzle-kit generate

bunx --bun drizzle-kit migrate
```

## Development

To start the development server run:

```bash
bun run dev
```

Open http://localhost:3001/ with your browser to see the result.
