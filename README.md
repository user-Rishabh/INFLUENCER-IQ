# InfluencerIQ
Brand Deal OS for Creators — Built for UniMerge 1.0

### Tech Stack
- **Framework:** Next.js 14 + TypeScript
- **Backend:** Supabase (Auth + PostgreSQL)
- **Email:** Nodemailer + Gmail SMTP
- **Charts:** Recharts
- **Styling:** Tailwind CSS
- **Deployment:** Vercel (deployment + cron jobs)

### Features
- **Kanban Board:** Track deals from pitched to paid.
- **Analytics:** Revenue forecasting and deal health scores.
- **Reminders:** Automated identity-based email reminders 3 days before deadlines.
- **Calendar:** Unified view of all content deliverables.
- **Multi-Channel:** Manage YouTube, Instagram, and Twitter in one place.

### Setup
1. Clone repo
2. `npm install`
3. Copy `.env.local.example` to `.env.local` and fill values:
   - Supabase URL & Keys
   - SMTP Host, Port, User, Pass
   - CRON_SECRET for security
4. Run Supabase schema from `/lib/schema.sql`
5. Run demo seed: `npx ts-node scripts/seed-demo-users.ts`
6. `npm run dev`

### Deploy on Vercel
1. Push to GitHub
2. Import on vercel.com
3. Add all env variables (Supabase, SMTP, etc.)
4. Deploy — cron runs automatically at 9 AM UTC

---
Developed as a premium solution for high-growth influencers.
