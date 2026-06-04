# Hosting Instructions — GitHub Pages (Free)

Your live URL will be: `https://YOUR_USERNAME.github.io/aditya-medical-supplies`

---

## Prerequisites

- A free GitHub account at https://github.com
- Git installed on your computer (https://git-scm.com/downloads)
- Node.js already installed (you have it)

---

## Step 1 — Update your GitHub username in 2 files

1. Open `vite.config.js` — the `base` is already set to `/aditya-medical-supplies/`. No change needed here unless you rename the repo.

2. Open `package.json` and replace `YOUR_GITHUB_USERNAME` in the `homepage` field with your actual GitHub username:
   ```json
   "homepage": "https://adityasupplies.github.io/aditya-medical-supplies"
   ```

---

## Step 2 — Create a GitHub repository

1. Go to https://github.com → click **New repository**
2. Name it exactly: `aditya-medical-supplies`
3. Set to **Public**
4. Do NOT initialize with README
5. Click **Create repository**

---

## Step 3 — Push your code

Open a terminal in the `aditya-medical-supplies` folder and run:

```bash
git init
git add .
git commit -m "Initial commit: Aditya Medical Supplies website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/aditya-medical-supplies.git
git push -u origin main
```

---

## Step 4 — Deploy to GitHub Pages

```bash
npm run deploy
```

This command:
1. Runs `npm run build` (creates the `dist/` folder)
2. Publishes `dist/` to a `gh-pages` branch on GitHub

---

## Step 5 — Enable GitHub Pages in repo settings

1. Go to your repo on GitHub → **Settings** → **Pages**
2. Under **Source**, select **Deploy from a branch**
3. Choose branch: `gh-pages` / folder: `/ (root)`
4. Click **Save**

Wait 1–2 minutes. Your site will be live at:
`https://YOUR_USERNAME.github.io/aditya-medical-supplies`

---

## Updating the website later

Whenever you make changes:

```bash
npm run deploy
```

That's it — it rebuilds and republishes automatically.

---

## Setting up the Contact Form (EmailJS)

The contact form currently logs to the console. To receive real emails:

1. Sign up free at https://www.emailjs.com
2. Create a service (Gmail is recommended)
3. Create an email template — use these variables:
   - `{{name}}`, `{{hospital}}`, `{{phone}}`, `{{email}}`, `{{message}}`
4. Copy your **Service ID**, **Template ID**, and **Public Key**
5. Open `src/components/contact/Contact.jsx` and replace the `onSubmit` function:

```js
import emailjs from "@emailjs/browser";

const onSubmit = async (data) => {
  await emailjs.send(
    "YOUR_SERVICE_ID",
    "YOUR_TEMPLATE_ID",
    data,
    "YOUR_PUBLIC_KEY"
  );
  setSubmitted(true);
  reset();
  setTimeout(() => setSubmitted(false), 6000);
};
```

---

## Replacing placeholder content

| Item | File | What to change |
|------|------|----------------|
| Phone number | `Navbar`, `Contact`, `Footer`, `WhatsAppButton` | Replace `+91 98765 43210` |
| Email | `Contact.jsx`, `Footer.jsx` | Replace placeholder email |
| WhatsApp link | `WhatsAppButton.jsx`, `Contact.jsx` | Replace `919876543210` with real number |
| Office address | `Contact.jsx`, `Footer.jsx` | Update if needed |
| Google Maps | `Contact.jsx` iframe src | Replace with your actual GMaps embed URL |
| Client logos/names | `Clients.jsx` | Replace placeholder hospital names |
| Testimonials | `Testimonials.jsx` | Replace with real quotes |
| Hero image | `Hero.jsx` | Replace Unsplash URL with your own photo |
| Logo | `Navbar.jsx`, `Footer.jsx` | Replace the HeartPulse icon with your real logo |
