# CSK · Roar of the Lion

A cinematic, scroll-driven tribute to the legacy of the **Chennai Super Kings** — telling the whole story from **2008 → 2026**: the eras, the legends, every season, the trophy room, the rivalries, the Yellow Army, and the road to **Roar 2026**.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lenis** smooth scrolling.

## 🌐 Live site

**https://fugal-chain.github.io/csk-legacy/**

## Pages

| Route | Story |
|---|---|
| `/` | Cinematic hero + gateway into every chapter |
| `/legacy` | The 2008→2026 evolution & why they're the best |
| `/seasons` | Year-by-year ledger of every season |
| `/matches` | Greatest matches |
| `/rivalries` | CSK vs MI / RCB / KKR head-to-heads |
| `/legends` | The Lions — click-to-zoom player banner |
| `/trophies` | Trophy room + memories gallery |
| `/fans` | The Yellow Army / Whistle Podu culture |
| `/roar-2026` | Countdown to the 2026 season |

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Production build (static export)

```bash
npm run build    # outputs static site to ./out
```

The site is statically exported (`output: "export"`) and configured with
`basePath: "/csk-legacy"` in production so it serves correctly from GitHub Pages.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the
static export and publishes it to GitHub Pages automatically.

## Credits

Player & memory photos sourced from Wikimedia Commons (freely licensed).
This is an unofficial fan tribute and is not affiliated with Chennai Super Kings or the BCCI/IPL.
