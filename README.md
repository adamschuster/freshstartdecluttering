# Fresh Start Decluttering — website

The website for **Fresh Start Decluttering LLC**, a professional organizer in Charlottesville, VA.
Built with [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com) and hosted for free on **GitHub Pages**.
Every push to `main` rebuilds and publishes the site automatically.

---

## Editing the site (no coding needed for most changes)

Almost all text lives in four small files. Edit them right on GitHub (open the file → pencil icon → **Commit changes**) and the live site updates in about a minute.

| What you want to change | File |
| --- | --- |
| Business name, hourly rate, social links, footer line, **contact-form email key** | `src/config/site.ts` |
| Home page text (hero, process steps, testimonials, mission, packages) and the About page | `src/data/content.ts` |
| The three service pages (intro, pricing, FAQs, etc.) and the home page service cards | `src/data/services.ts` |
| Before & after projects | `src/data/results.ts` |
| Brand colors and fonts | `src/styles/global.css` (the `@theme` block at the top) |

### Adding a before & after project
1. Upload two photos to `public/images/results/` named `<name>-before.avif` and `<name>-after.avif`
   (`.jpg`/`.webp` work too if you also change the extension in `src/components/BeforeAfter.astro`).
2. Add one line to `src/data/results.ts`, e.g.
   `project("pantry", "Pantry", "Before: …describe the photo…", "After: …describe the photo…"),`

### Adding an FAQ to a service page
Add a `{ q: "Question?", a: "Answer." }` entry to that service's `faqs` list in `src/data/services.ts`.

---

## Contact form

GitHub Pages only serves static files, so the form posts to **[Web3Forms](https://web3forms.com)** (free: 250 submissions/month), which emails each inquiry to the business inbox.

1. Go to <https://web3forms.com>, enter the email address that should receive inquiries, and click **Create Access Key**.
2. Open the email they send, copy the key, and paste it into `accessKey` in `src/config/site.ts`.
3. Commit. Submit a test message on the live site to confirm it arrives.

Fields sent: Name, Phone, Email, Location, Message (same as the old Webflow form). The visitor's email is set as the reply-to, so you can reply directly. A hidden "honeypot" field blocks most spam bots.

---

## Images

Photos from the old Webflow site are listed in `scripts/images.manifest.json`.
After the first push, run **Actions → "Import images from Webflow" → Run workflow** once.
It downloads the photos into `public/images/` and commits them so the site never depends on Webflow again.
(The deploy workflow also fetches any missing images on every build as a safety net.)

---

## Working on it locally (optional)

Requires [Node.js](https://nodejs.org) 22.23+ (or 24).

```bash
npm install
npm run fetch-images   # first time only
npm run dev            # live preview at http://localhost:4321
npm run build          # production build into dist/
```

## Project structure

```
src/
  config/site.ts        business details + contact-form settings
  data/                 all page copy (content.ts, services.ts, results.ts)
  components/           reusable building blocks (Header, Footer, BeforeAfter, ContactForm…)
  components/home/      sections of the home page
  layouts/              BaseLayout (SEO, header/footer) and ServicePage template
  pages/                one file per URL (URLs match the old Webflow site)
  scripts/reveal.ts     scroll animations
  styles/global.css     colors, fonts, shared styles
public/                 files served as-is (images, favicon)
scripts/                image import tool
.github/workflows/      automatic deploy + one-time image import
```

## Hosting

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.
It detects whether the site is on `adamschuster.github.io/freshstartdecluttering` or the custom domain and sets links accordingly — nothing to change when the domain is connected.
