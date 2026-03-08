# YOUNGISSTAN STUDIO — Deployment Guide

## Before You Go Live — Replace These Placeholders

Search the codebase for these and replace with real values:

| Placeholder           | Replace With                        |
|-----------------------|-------------------------------------|
| `9XXXXXXXXX`          | Real 10-digit phone number           |
| `YOUR_FORM_ID`        | Formspree form ID (see below)        |
| `@youngissstan_studio`| Real Instagram handle               |

---

## Local Development

1. Install VS Code: https://code.visualstudio.com
2. Install "Live Server" extension (by Ritwick Dey)
3. Open `youngisstan-studio/` folder in VS Code
4. Right-click `index.html` → "Open with Live Server"
5. Site opens at http://127.0.0.1:5500

---

## Formspree Form Setup (Free — No Backend Needed)

1. Go to https://formspree.io → Sign up free
2. Create New Form → Name it "Youngisstan Enquiries"
3. Copy the Form ID (looks like: `xrgvpqkb`)
4. In ALL .html files, replace `YOUR_FORM_ID` with your ID:
   ```
   https://formspree.io/f/xrgvpqkb   ← example
   ```
5. Submissions arrive in your email + Formspree dashboard
6. Free plan: 50 submissions/month. Paid: unlimited.

---

## GitHub Pages Deployment

### Step 1: Create GitHub Repo
1. Go to https://github.com → New Repository
2. Name: `youngisstan-studio`
3. Visibility: Public
4. Click "Create repository"

### Step 2: Push Code
```bash
# In VS Code Terminal (Ctrl + `)
git init
git add .
git commit -m "Initial: Youngisstan Studio website"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/youngisstan-studio.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to your repo → Settings → Pages
2. Source: Deploy from branch
3. Branch: `main` / Folder: `/ (root)`
4. Click Save
5. Wait ~2 minutes → Site live at:
   `https://YOURUSERNAME.github.io/youngisstan-studio/`

---

## Custom Domain Setup (e.g. youngissstan.com)

### Step 1: Buy Domain
Buy from GoDaddy, Namecheap, or Google Domains.

### Step 2: GitHub Settings
1. Repo → Settings → Pages → Custom domain
2. Enter: `youngissstan.com`
3. Click Save (GitHub creates a CNAME file)

### Step 3: DNS Records at Registrar
Add these A Records pointing to GitHub:
```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```
And a CNAME Record:
```
www → YOURUSERNAME.github.io
```

### Step 4: HTTPS
- Check "Enforce HTTPS" in GitHub Pages settings
- Wait up to 24 hours for DNS propagation

---

## Updating the Website

```bash
# Make changes → then:
git add .
git commit -m "Updated: describe your change"
git push
```
GitHub Pages auto-deploys in ~60 seconds.

---

## Folder Structure (Do Not Change)
```
youngisstan-studio/
├── index.html        ← Homepage (MUST be in root)
├── academy.html
├── studio.html
├── placement.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/           ← Add your photos here (lowercase filenames)
```

## Adding Images
1. Save as `.webp` format for speed (use https://squoosh.app)
2. Name files lowercase, no spaces: `studio-mic.webp`
3. Place in `/images/` folder
4. Reference: `<img src="images/studio-mic.webp" alt="Description">`

---

## SEO Checklist Before Launch
- [ ] Replace all phone numbers
- [ ] Set up Formspree and replace form ID
- [ ] Add Google Analytics (paste GA4 script before `</head>`)
- [ ] Submit sitemap to Google Search Console
- [ ] Add real images (WebP format, <200KB each)
- [ ] Test all links work on mobile
- [ ] Verify WhatsApp pre-filled message is correct
