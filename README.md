# 真光福传 · Lux Vera（天主教福传网站）

基于 **Astro 5** 构建的纯静态天主教信仰宣传与灵修网站，托管于 **GitHub Pages**，通过 **Cloudflare DNS** 绑定自定义域名 `173682.xyz`（原个人介绍页保留在 `www.173682.xyz`）。

## 站点栏目

- `/` — 首页（主视觉、今日福音默想、四大板块导览、精选文章、圣人预览）
- `/faith` — 认识信仰（核心信理、七件圣事、常见问答 FAQ）
- `/prayers` — 常用经文与玫瑰经指南（含阅读字号切换、按今日星期自动高亮玫瑰经奥迹）
- `/liturgy` — 每日读经、礼仪年历季节色彩与圣人传记
- `/articles` — Markdown 福传文章专栏（支持分类筛选）
- `/contact` — 成人慕道班（RCIA）流程、首次进堂小贴士与联系方式
- `/admin` — **纯静态 GitHub API 内容管理后台**（在线新建/上传/编辑/删除文章与圣人传记、上传插图、实时预览、查看自动部署状态）

## 使用在线管理后台（/admin，任意设备纯密码登录）

> 后台入口已从全部公开页面移除，且配置了 `robots.txt` 与 `noindex`，仅可通过手动访问 `https://173682.xyz/admin` 打开。

- **工作原理**：网站本体 100% 托管在 GitHub Pages；后台通过已部署在你的 Cloudflare 账号下的专属 Worker（`catholic-admin-api`，域名 `https://admin-api.173682.xyz`）完成密码校验并代为调用 GitHub API。
- **任意设备免输 Token**：无论在任何陌生手机还是电脑上打开 `https://173682.xyz/admin`，**只需输入你设定的管理员密码**即可直接写文章、上传 `.md` 和插图，GitHub Token 永远不会暴露在浏览器或代码仓库里。
- **只需在 Cloudflare 配置 2 个加密密钥（Secrets）**：
  进入 Cloudflare 控制台 → **Workers & Pages → `catholic-admin-api` → Settings → Variables and Secrets**，新增 2 个类型为 **Secret** 的变量（`SESSION_SECRET` 已自动生成并配置好）：
  1. `ADMIN_PASSWORD`：你自己设定的管理员登录密码
  2. `GITHUB_TOKEN`：在 [GitHub Fine-grained tokens](https://github.com/settings/personal-access-tokens/new) 创建的仅限本仓库 `Contents: Read and write`（可选 `Actions: Read-only`）的令牌
  - 如果你的 GitHub 仓库名不是 `catholic-site`，顺手把同页面的明文变量 `GITHUB_REPO` 改成你的实际仓库名即可。
- **路径安全白名单**：Worker 服务端严格限定只能操作 `src/content/articles/*.md`、`src/content/saints/*.md` 和 `public/uploads/*`，绝不允许修改网站代码或工作流文件。

## 本地预览

```powershell
cd C:\Users\ACER\Desktop\catholic-site
npm install
npm run dev
```

浏览器打开终端提示的 `http://localhost:4321` 即可预览。

## 日常更新内容（只需写 Markdown）

- **发布新文章**：在 `src/content/articles/` 目录新建一个 `.md` 文件（参考已有文章的 frontmatter 头部），推送到 GitHub `main` 分支即自动构建上线。
- **新增圣人传记**：在 `src/content/saints/` 目录新建一个 `.md` 文件，推送后会自动出现在「圣言与圣人」页面。

## 部署到 GitHub Pages + Cloudflare 指向步骤

### 1. 推送到 GitHub 新仓库

在 GitHub（`holamian827-oss`）创建一个新仓库（例如 `catholic-site`，设为 Public），然后在本地项目目录执行：

```powershell
cd C:\Users\ACER\Desktop\catholic-site
git init -b main
git add .
git commit -m "Initial commit: 真光福传天主教网站"
git remote add origin https://github.com/holamian827-oss/catholic-site.git
git push -u origin main
```

### 2. 开启 GitHub Pages

1. 进入仓库 **Settings → Pages**。
2. **Build and deployment → Source** 选择 **GitHub Actions**。
3. 等待 Actions 中的 `Deploy Catholic Site to GitHub Pages` 运行变绿。
4. 在 **Custom domain** 填入 `173682.xyz` 并保存（项目内 `public/CNAME` 已预先写好 `173682.xyz`）。

### 3. Cloudflare DNS 指向（可让我直接通过 Cloudflare API 一键完成）

- 保留 `www.173682.xyz` → `d1pkmtzc2o3iqr.cloudfront.net`（继续托管你原来的个人介绍页）。
- 保留 `_67a778714015327d2cc1e681c59c652c.173682.xyz`（AWS 证书自动续期校验记录，切勿删除）。
- 将根域名 `173682.xyz` 原来的两条 CloudFront `A` 记录替换为 GitHub Pages 官方四条 `A` 记录（先保持「仅 DNS / 灰云」让 GitHub 签发 TLS 证书）：
  - `185.199.108.153`
  - `185.199.109.153`
  - `185.199.110.153`
  - `185.199.111.153`
- 待 GitHub Pages 页面出现绿色对勾并勾选 **Enforce HTTPS** 后，再在 Cloudflare 开启 `173682.xyz` 的小黄云代理（Proxied），并确认 Cloudflare SSL/TLS 模式为 **Full** 或 **Full (Strict)**。
