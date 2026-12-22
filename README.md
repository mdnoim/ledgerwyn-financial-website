# Ledgerwyn

Concept website for a fictional AI-assisted financial management firm for small
businesses in the US. Portfolio project. Not financial advice.

Built with Next.js, TypeScript and Tailwind CSS. No database and no environment
variables.

    npm install
    npm run dev

- `content/site.ts`: all copy, sample figures and articles
- `lib/finance.ts`: runway and projection math
- `lib/books.ts`: ledger entries, categories and cash plan for `/dashboard`
- `components/demo/`: the dashboard demo
- `lib/assistant.ts`: the rules behind the finance assistant (no model or API key)
- `components/services/`: the services page
- `components/`: one file per homepage section
- `public/photos/CREDITS.md`: photo sources

Deploy: import the repository in Vercel and keep the default settings.
