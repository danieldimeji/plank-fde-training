# WorkBot

WorkBot is an AI assistant and workflow engine for a company's operations, finance and support teams. It also serves that company's own customers. Employees talk to it in a web app, in Slack and by voice. Customers reach it on WhatsApp, SMS and iMessage.

It answers from the company's knowledge base and policies, and cites its sources. It takes in work from email, documents and tickets, and applies the company's rules. It asks a person to approve what matters, and hands off to a person when it should. It acts in the systems the company already runs: the CRM for customer records, ticketing, and the ERP for finance and operations. An admin console lets each customer set it up without code.

This describes the finished product. It is built up in small steps, so check the code for what exists today.

Stack: Next.js (App Router), TypeScript, Tailwind, shadcn/ui, deployed on Vercel.

## Commands

Use pnpm, never npm or yarn.

- `pnpm install`: install dependencies
- `pnpm dev`: start the dev server
- `pnpm check`: ESLint (no warnings allowed), Prettier, types and a production build. CI runs the same command, and it must pass before every merge.
- `pnpm format`: fix formatting
- `pnpm dlx shadcn@latest add <name>`: add a UI component, then run `pnpm format`

## Conventions

- **Where files go:** pages, layouts and API routes in `src/app`, shadcn components in `src/components/ui`, our own shared components in `src/components`, everything else shared in `src/lib`. Import with `@/`.
- **Server Components by default:** add `"use client"` only for state, event handlers or browser APIs, and on the smallest component that needs it.
- **Environment variables:** only `src/lib/config.ts` reads `process.env`. Create it with the first variable, and import from it everywhere else.
- **Changes:** one small feature per branch and pull request, merged with a merge commit.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
