# Paimon Finance Tech

Company site for **Paimon Finance Tech**, the technology and engineering team behind [Paimon Finance](https://www.paimon.finance/).

Intended domain: [https://www.paimonlabs.tech](https://www.paimonlabs.tech)

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Copy `.env.example` to `.env.local` and fill in the Supabase and admin values before using apply or `/admin`.

## Build

```bash
npm run build
npm start
```

## Pages

- `/` Home
- `/capabilities` Engineering capabilities
- `/protocol` Protocol and mainnet map
- `/security` Security practice and disclosure
- `/about` Team mission
- `/careers` Open roles
- `/careers/[slug]` Role description
- `/apply` Application form
- `/admin` Candidate desk
- `/contact` Engineering contact

## Careers and Supabase

1. Create a Supabase project, or reuse the project already named in `.env.local`.
2. Run `supabase/setup.sql` in the Supabase SQL editor. This creates `paimon_career_applications`.
3. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET`.
4. Restart the Next.js server, then open `/admin` and sign in with `ADMIN_PASSWORD`.

Role files live in `src/content/jobs/roles`. Set `open: false` to hide a role without deleting it.
