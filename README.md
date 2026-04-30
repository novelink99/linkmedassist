# LinkMed Assist — Novalink Medical Concierge Website

Cross-border medical concierge website for [linkmedassist.com](https://linkmedassist.com).  
Operated by Navalink Pte. Ltd. (Singapore).

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the site.

## Build for Production

```bash
npm run build
```

Output files are in the `dist/` folder.

## Deploy to Vercel (Recommended)

### Step 1: Push to GitHub

```bash
# In this project folder:
git init
git add .
git commit -m "v1.0 — LinkMed Assist launch"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/linkmedassist.git
git push -u origin main
```

### Step 2: Connect Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Select your `linkmedassist` repository
4. Framework Preset will auto-detect **Vite** — leave defaults
5. Click **Deploy**
6. Wait ~60 seconds, your site is live at `linkmedassist.vercel.app`

### Step 3: Bind Custom Domain

1. In Vercel dashboard → your project → **Settings → Domains**
2. Add `linkmedassist.com`
3. Vercel will show you DNS records to configure:
   - Go to your domain registrar (where you bought linkmedassist.com)
   - Add an **A record**: `@` → `76.76.21.21`
   - Add a **CNAME record**: `www` → `cname.vercel-dns.com`
4. Wait 5–10 minutes for DNS propagation
5. Vercel auto-provisions **HTTPS** (free SSL certificate)

### Done! 

Your site is now live at:
- `https://linkmedassist.com`
- `https://www.linkmedassist.com`

## Project Structure

```
linkmedassist/
├── index.html          # Entry HTML with SEO meta tags
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── public/
│   └── favicon.svg     # Browser tab icon
└── src/
    ├── main.jsx        # React entry point
    └── App.jsx         # Full website (single component)
```

## Updating Content

Edit `src/App.jsx` directly — all content (text, hospitals, services) is in the data arrays at the top of the file. After editing:

```bash
git add .
git commit -m "update content"
git push
```

Vercel will auto-deploy within 30 seconds.

## Tech Stack

- **React 18** — UI framework
- **Vite 6** — Build tool
- **Vercel** — Hosting (free tier is sufficient)
- No database, no backend — pure static site
