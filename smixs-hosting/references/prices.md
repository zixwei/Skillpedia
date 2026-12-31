# Prices and limits, read on 2026-12-28

These prices are for choosing, not for the report: open the page and compare before you write into `DEPLOY.md`. "Not checked" means the official page was not opened.

| Where | Price per month | Keep in mind |
|---|---|---|
| Cloudflare Pages, Workers | free; paid Workers from $5 | short requests; not for long jobs |
| Vercel | free; Pro $20 per person | check the terms for commercial use on the free plan (not checked) |
| Hetzner Cloud | CX23 €5.99, CX33 €8.99, CPX22 €16.99 | your own Linux, updates and backups are on you; cheap lines sell out; a new account has a core limit |
| Render | background process from $7, 1 CPU and 2 GB $25 | restarts by itself, logs for 7-30 days |
| Railway | from $5, the first $5 of usage included | then the bill grows with the load, set a limit |
| Fly.io | 256 MB $2.19, 1 GB $6.70, 2 GB $13.39 | disk and snapshots are extra |
| DigitalOcean | from $4 | the smallest server has little memory |
| AWS Lightsail | 512 MB $3.50, 1 GB $5 | plain EC2 is more expensive and complex; preemptible machines can be taken at any moment |
| Neon, Supabase (database) | free plans exist; Supabase Pro $25 | the free one falls asleep without requests, check the terms (not checked) |
| GPU by the hour: Runpod, Modal | H100 about $2.9-4.3 per hour | only with auto-stop and a spend cap |

## Data inside the country

| Country | Providers and the "from" price |
|---|---|
| Uzbekistan | acdn.uz 78,000 UZS, mycloud.uz ≈67,500 UZS without VAT, serverplus.uz 160,000 UZS, uzcloud.uz 208,000 UZS |
| Kazakhstan | adastracloud.kz 4,880 ₸, ps.kz 14,450 ₸ |
| Russia | selectel.ru ≈950 ₽, yandex.cloud 1,659 ₽ |
| European Union | Hetzner, Germany and Finland, €5.99 |

Uzbekistan, read on 2026-12-28: since 2026-03-27 biometric and genetic data and data of telecom subscribers must be stored inside the country; other personal data may be stored abroad under the conditions of article 27¹ ([lex.uz](https://lex.uz/ru/docs/4396428)). Other countries were not checked. Open the text again before you decide, and ask a lawyer.

Pages: cloudflare.com/plans, vercel.com/pricing, hetzner.com/cloud, render.com/pricing, railway.com/pricing, fly.io/docs/about/pricing, digitalocean.com/pricing, aws.amazon.com/lightsail/pricing, neon.com/pricing, supabase.com/pricing, runpod.io/pricing, modal.com/pricing.
