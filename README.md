# Haxed Ape Society — Cloudflare starter

This is a deployment starter, **not a live Play-to-Earn system yet**. It contains:
- A responsive frontend shell.
- A Cloudflare Worker API that reads `doodlemaster` NFT ownership from the WAX AtomicAssets API.
- A D1 schema for players, battle records, and payout records.

## Deploy frontend
1. In Cloudflare Dashboard, open **Workers & Pages → Create application → Pages → Upload assets** (or Direct Upload).
2. Upload the `public` folder contents. Set project name to `haxed-ape-society`.
3. The site will receive a `*.pages.dev` address.

## Deploy API Worker
1. Open **Workers & Pages → Create application → Worker**.
2. Create a Worker named `haxed-ape-society-api`.
3. Paste the code from `worker/index.js` into the editor and deploy.
4. In Worker Settings → Bindings, add a D1 database binding:
   - Variable name: `DB`
   - Select/create database: `haxed-ape-society`
5. Apply `migrations/0001_init.sql` to that D1 database using the D1 console or Wrangler.
6. In Worker Settings → Variables, add:
   - `ALLOWED_ORIGIN` = your Pages URL, e.g. `https://haxed-ape-society.pages.dev`
7. Update `API_BASE` in `public/index.html` to your Worker URL, e.g. `https://haxed-ape-society-api.<your-subdomain>.workers.dev`.

## Security status
- NFT ownership endpoint is read-only and checks the exact collection `doodlemaster`.
- This starter does **not** authenticate a wallet session, verify battle outcomes, or send payouts.
- Do not enable cash/token rewards until wallet signature verification, server-side battle simulation, admin authorization, rate limits, replay protection, treasury controls, and payout transaction verification have been implemented and independently tested.
- Never paste a wallet seed phrase or private key into Cloudflare variables, chat, or this project.
