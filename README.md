# eduralabs.com

Marketing site for Eduralabs, a software studio that builds products for companies.

```bash
npm install
cp .env.example .env.local   # add your Web3Forms key
npm run dev                  # http://localhost:3000
```

- Copy: `content/site.ts` · Brand: `docs/brand.md`, `docs/tokens.css` · Brief: `docs/brief.md`
- Agent rules (Codex/Claude): `AGENTS.md`

## Contact form
1. Go to web3forms.com, enter **hello@eduralabs.com**, and get the access key from that inbox.
2. Put it in `.env.local` and in Vercel → Project → Settings → Environment Variables as `NEXT_PUBLIC_WEB3FORMS_KEY`.

## Deploy (Vercel + Hostinger domain)
1. Vercel → Add New → Project → import `edura-labs/eduralabs` → Deploy (defaults are fine).
2. Vercel → Project → Settings → Domains → add `eduralabs.com` and `www.eduralabs.com`.
3. Hostinger → Domains → eduralabs.com → DNS records. Use the exact values Vercel shows; typically:
   - `A` record, name `@`, value `76.76.21.21`
   - `CNAME` record, name `www`, value `cname.vercel-dns.com`
   Delete any old `A`/`CNAME` on `@`/`www` that point elsewhere (Hostinger parking). **Leave MX/TXT records alone** — they carry email.
4. Wait for Vercel to show "Valid configuration" (minutes to a few hours). HTTPS is automatic.
