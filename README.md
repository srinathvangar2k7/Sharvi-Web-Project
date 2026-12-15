# Sharvi Digital Solutions — Full MERN Stack Agency Platform 

**Your Digital Growth Partner.** • *Take Your Business Online.*  
Narayangaon, Maharashtra, India • `+91 89994 13686`

---

## Tech Stack
- **Frontend:** React.js, Vite, JavaScript (no TypeScript/TSX), Tailwind CSS, Framer Motion, React Router DOM, Axios, Lucide React
- **Backend:** Node.js, Express.js, JavaScript, MongoDB Atlas, Mongoose, JWT, bcryptjs
- **Integrations:** Cloudinary (image uploads), Brevo (transactional email alerts & confirmations), n8n (lead webhook automation), Google Analytics 4, Google Search Console, WhatsApp click-to-chat, Dynamic XML Sitemap (`/api/sitemap.xml`)
- **Deployment:** GitHub + Vercel + MongoDB Atlas

---

## Local Development Setup

### 1. Configure Environment Variables
Copy the example files and fill in your credentials:
- `server/.env.example` → `server/.env`
- `client/.env.example` → `client/.env`

### 2. Install Dependencies
```bash
npm --prefix server install
npm --prefix client install
```

### 3. Seed MongoDB Atlas (Admin User, Navbar, Services, Portfolio, Blog, Pricing, Testimonials)
```bash
npm run seed
```

### 4. Run Backend & Frontend
```bash
# Terminal 1 (Express API on http://localhost:5000)
npm run dev:server

# Terminal 2 (React + Vite on http://localhost:5173)
npm run dev:client
```

---

## Admin CMS Access
Visit `/admin/login` using the `ADMIN_EMAIL` and `ADMIN_PASSWORD` configured in `server/.env` (seed defaults: `admin@sharvidigitalsolutions.com` / `ChangeMe@123!` — change immediately in production).

From `/admin`, you can manage:
- **Navbar & Site Settings** (reorder, add/remove, toggle visibility/CTA button/Services dropdown, hero copy, GA4/GSC IDs, brand logo via Cloudinary)
- **Leads & Enquiries** (contact forms, quote requests, consultation slots, status pipeline, notes, Brevo/n8n sync status)
- **Services, Portfolio Case Studies, Blog Insights, Testimonials, Pricing Packages**

---

## Deployment on Vercel + MongoDB Atlas
1. Push repository to GitHub.
2. Deploy `server/` as a Vercel project (`server/vercel.json` routes traffic to `server/api/index.js`). Set all `server/.env` variables in Vercel Project Settings.
3. Deploy `client/` as a Vercel project (`client/vercel.json` handles SPA routing). Set `VITE_API_URL` to your deployed backend URL (e.g., `https://api.sharvidigitalsolutions.com/api`).
4. Submit `https://<api-domain>/api/sitemap.xml` in Google Search Console.
