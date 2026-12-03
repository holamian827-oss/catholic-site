# Lux Vera · 真光福传

[![License: MIT](https://img.shields.io/badge/License-MIT-C5A059.svg)](./LICENSE)
[![Built with Astro](https://img.shields.io/badge/Built%20with-Astro%205-162B49.svg)](https://astro.build)
[![Cloudflare Workers](https://img.shields.io/badge/Edge%20CMS-Cloudflare%20Workers-F38020.svg)](https://workers.cloudflare.com)

**Live Site:** https://173682.xyz  
**Languages:** Simplified Chinese (`/`) · Traditional Chinese (`/zh-tw/`) · English (`/en/`)

**Lux Vera (真光福传)** is an open-source, strictly **non-profit** multilingual Catholic faith, prayer, liturgy, and spiritual reading resource — built on a reusable, zero-database **Astro 5 + Cloudflare Workers Git-backed CMS** architecture.

Any parish, study group, or non-profit community can fork this repository to publish a fast, accessible, multilingual static website with a lightweight password-protected web editor — with no traditional servers or databases to maintain.

---

## Key Features

- **Multilingual Static Architecture (`zh-Hans`, `zh-Hant`, `en`)**:
  - Dedicated locale routes (`/`, `/zh-tw/`, `/en/`) with `hreflang`, canonical tags, and automatic multilingual `sitemap.xml` generation (`src/pages/sitemap.xml.ts`).
  - Content Collections (`src/content/articles/` & `src/content/saints/`) typed with Astro Content Layer & Zod schemas.
- **Zero-Database Git-Backed CMS (`/admin` + Cloudflare Worker)**:
  - Password-only web editor (`src/pages/admin.astro`) backed by a minimal Cloudflare Worker proxy (`worker/index.js`).
  - Never exposes GitHub tokens to the browser: uses HMAC-SHA256 constant-time password verification, 12-hour signed session tokens, per-IP brute-force rate limiting, strict CORS allowlists, and strict repository path allowlists (`src/content/articles/*.md`, `src/content/saints/*.md`, `public/uploads/*`).
  - Commits Markdown articles and images directly via the GitHub Contents API, automatically triggering GitHub Actions builds.
- **Edge-First Performance & Accessibility**:
  - Pure static HTML/CSS/JS output served behind Cloudflare CDN with immutable asset caching, Brotli/HTTP3, semantic HTML, adjustable prayer reading font sizes, and automatic daily Rosary mystery highlighting.

## Site Structure

| Route (zh-CN / zh-TW / EN) | Purpose |
| --- | --- |
| `/` · `/zh-tw/` · `/en/` | Home — overview, daily Gospel meditation, featured articles & saints |
| `/faith` | Core Catholic teachings, Seven Sacraments, honest FAQ |
| `/prayers` | Common prayers & Rosary meditation guide (auto-highlights today's mysteries) |
| `/liturgy` | *Lectio Divina*, liturgical calendar colors, and saint biographies |
| `/articles` | Filterable Markdown articles collection |
| `/contact` | RCIA introduction, first-time Mass visitor tips, and contact guidance |
| `/sitemap.xml` | Automatically generated multilingual XML sitemap |
| `/admin` | `noindex` password-protected CMS powered by the Cloudflare Worker proxy |

## Project Layout

```text
├── .github/workflows/deploy.yml   # GitHub Actions build & GitHub Pages deployment
├── public/                        # robots.txt, CNAME, favicon.svg, uploads/
├── src/
│   ├── components/views/          # Shared multilingual page views
│   ├── content/articles/          # Markdown articles (zh-cn / zh-tw / en)
│   ├── content/saints/            # Saint biographies (zh-cn / zh-tw / en)
│   ├── i18n/translations.ts       # Multilingual UI dictionary & helpers
│   ├── layouts/Layout.astro       # Base layout with SEO, hreflang & switcher
│   ├── pages/                     # Locale routes, sitemap.xml.ts, admin.astro
│   └── styles/global.css          # Design system & responsive typography
└── worker/
    ├── index.js                   # Cloudflare Worker Git-backed CMS auth proxy
    └── wrangler.jsonc             # Worker configuration with observability enabled
```

## Quick Start (Self-Hosting / Forking)

### 1. Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser. Build the production static output with:

```bash
npm run build
```

### 2. Deploy Static Site (GitHub Pages / Cloudflare Pages)

- Push to `main` to trigger `.github/workflows/deploy.yml` (Astro static build → GitHub Pages), or connect the repository directly to Cloudflare Pages (`npm run build`, output directory `dist`).
- Update `site` in `astro.config.mjs`, `SITE` in `src/pages/sitemap.xml.ts`, and `public/CNAME` to your own domain.

### 3. Deploy the Optional Cloudflare Worker CMS Proxy

1. Configure `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_BRANCH`, and `ALLOWED_ORIGINS` in `worker/wrangler.jsonc`.
2. Deploy the Worker (`cd worker && npx wrangler deploy`) and bind a custom HTTPS domain (e.g. `admin-api.yourdomain.com`).
3. Add three encrypted Worker Secrets in Cloudflare:
   - `ADMIN_PASSWORD`: administrator password for `/admin`
   - `SESSION_SECRET`: random 256-bit secret for signing session tokens
   - `GITHUB_TOKEN`: fine-grained GitHub PAT scoped **only** to this repository (`Contents: Read and write`, optional `Actions: Read-only`)

---

## 中文简介

**真光福传 · Lux Vera（https://173682.xyz）** 是一个完全**非营利、开源**的三语（简体中文 / 繁體中文 / English）天主教信仰入门、常用经文、礼仪年历与圣人传记网站，同时提供一套可复用的 **Astro 5 + Cloudflare Workers 无数据库静态内容管理方案**。

- **开源协议**：代码采用 [MIT License](./LICENSE) 开源，欢迎任何堂区、福传小组或非营利社区 Fork 自建与二次开发。
- **零服务器维护**：静态页面通过 GitHub Actions 自动构建发布，Cloudflare 负责全球边缘缓存与安全防护，`/admin` 后台由轻量级 Cloudflare Worker 加密代理提交 Markdown 内容至 GitHub。
- **参与贡献**：欢迎通过 Pull Request 或 Issue 补充翻译、校对经文、优化无障碍与前端体验，详见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## License

Released under the [MIT License](./LICENSE). This is a strictly non-profit open-source project.
