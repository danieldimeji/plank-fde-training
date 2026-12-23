# WorkBot

An AI assistant and workflow engine for a company's operations, finance and
support teams, and for that company's own customers.

The goal is an assistant that answers from company knowledge with cited sources,
takes in work from email, documents and tickets, applies the company's rules,
asks a person to approve what matters, and acts in the CRM, ticketing and ERP
systems the company already runs.

WorkBot is being built step by step in Plank's
[AI FDE Course](https://joinplank.com/ai-fde-course). So far it has the app
scaffold, automated checks and deployment.

Live: https://plank-fde-training-deploy.vercel.app

## Run it

Needs Node.js 26 and pnpm.

```sh
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Check it

`pnpm check` runs ESLint, Prettier, TypeScript and a production build. GitHub
Actions runs the same command on every pull request and every push to `main`.
Vercel deploys `main` to production and other branches as previews.

Conventions for contributors and coding agents are in [AGENTS.md](AGENTS.md).
