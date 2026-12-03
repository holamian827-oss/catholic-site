# Contributing to Lux Vera (真光福传)

Thank you for your interest in contributing to **Lux Vera**, an open-source, strictly non-profit multilingual Catholic faith, liturgy, and prayer resource built with Astro 5 and Cloudflare Workers.

## Ways to Contribute

1. **Multilingual Content & Translations**:
   - Articles live in `src/content/articles/*.md` with a `lang` frontmatter field (`zh-cn`, `zh-tw`, or `en`).
   - Saint biographies live in `src/content/saints/*.md` with a `lang` frontmatter field (`zh-cn`, `zh-tw`, or `en`).
   - UI strings live in `src/i18n/translations.ts`.
2. **Accessibility, Performance & Static CMS Improvements**:
   - Frontend views are located in `src/components/views/` and `src/layouts/Layout.astro`.
   - The lightweight Cloudflare Workers Git-backed CMS proxy is located in `worker/index.js`.
3. **Bug Reports & Suggestions**:
   - Open a GitHub Issue describing the issue, affected URL/language, or proposed enhancement.

## Local Development

```bash
npm install
npm run dev
```

Before opening a Pull Request, please verify that the static site builds cleanly:

```bash
npm run build
```

## License

By contributing to this repository, you agree that your contributions will be licensed under the [MIT License](./LICENSE).

---

## 参与贡献（中文说明）

感谢关注 **真光福传 · Lux Vera**（完全非营利、开源的多语言天主教信仰、祈祷与灵修知识库）。

- **投稿与翻译**：可在 `src/content/articles/` 新增或校对文章，或在 `src/content/saints/` 补充圣人传记（通过 frontmatter 中的 `lang: zh-cn | zh-tw | en` 区分语种）。
- **代码与无障碍优化**：欢迎提交 PR 优化 Astro 页面模板、多语言词条（`src/i18n/translations.ts`）或 Cloudflare Worker 无后端管理代理（`worker/index.js`）。
- 提交前请运行 `npm run build` 确认全部静态页面构建无误。所有贡献均遵循 [MIT 开源协议](./LICENSE)。
