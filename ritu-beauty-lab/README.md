Ritu’s Beauty Lab — Website
================================

This is a simple business website for Ritu’s Beauty Lab built with Next.js, TypeScript, and Tailwind CSS.

What’s included
---------------
- Home page with hero and Book Appointment button
- Services page with pricing
- Booking page with a form and available time slots
- Admin page (password) to view bookings
- Email confirmation using Resend (optional)

Quick start (for non‑technical users)
------------------------------------
1) Install Node.js LTS from `https://nodejs.org`.
2) Open this folder in VS Code or your terminal.
3) Copy `.env.example` to `.env.local` and fill in values (optional for email/admin).


4) Install dependencies and run the site:

```bash
npm install
npm run dev
```

5) Visit `http://localhost:3000` in your browser.

Booking and data storage
------------------------
- Appointments are saved to `src/data/appointments.json` (no database required).
- Services come from `src/data/services.json`.

Admin access
------------
- Go to `/admin`.
- Enter the password from the `ADMIN_TOKEN` value in `.env.local`.

Email confirmations (optional)
------------------------------
1) Create a Resend account: `https://resend.com`.
2) Set the following in `.env.local`:

```
RESEND_API_KEY=your_resend_key
MAIL_FROM=Your Name <no-reply@yourdomain.com>
OWNER_EMAIL=owner@email.com
ADMIN_TOKEN=choose-a-strong-password
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

3) New bookings will send confirmation to the client and the owner.

Branding and colors
-------------------
- The site uses a white/pink/rose-gold inspired palette via Tailwind.
- Adjust styles in `src/app/globals.css` as needed.

Deploying
---------
- You can deploy easily to Vercel. Create an account at `https://vercel.com`, import this project, and set the same environment variables in the project settings.

Notes
-----
- Local JSON files are suitable for demos and low traffic. For real use, move to a database and protected admin area.
