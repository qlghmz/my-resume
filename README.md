# 个人站

本地：`npm run dev` → http://127.0.0.1:8787/

## 多平台分发（作者本地工具，不上线）

发布顺序、账号和历史记录见[博客发布记录](scripts/syndicate/PUBLISHING.md)。主站首发后，优先安排 LinkedIn 英文动态，再按题材选择海外博客。

**不是站点功能、不给访客看。** 代码在 `scripts/syndicate/`（部署已 ignore），仅 `npm run dev` 时挂本地路由；线上没有这个页面和 API。

主站文章为原文源，一键生成博客园 / 掘金 / CSDN / Dev.to / Qiita / Medium 稿，文首与文末带主站链接。

- **国内**：默认只生 Markdown（`syndicate-out/`），自行粘贴。
- **欧美 Dev.to / 日本 Qiita**：支持自动发布（读本地 `.env` token）。默认草稿 / 限定公开；加 `--live` 才公开。
- **博客园**：目前生成 Markdown；需要先在博客园开通博客，自动发布接口尚未接入。账号中心的个人 Access Token 与 MetaWeblog 令牌是不同的接入方式。

```text
# 生成全部平台稿
npm run syndicate -- --list
npm run syndicate -- --id taobao-outsource-group-half-year

# 自动发到 Dev.to + Qiita（先草稿）
cp .env.example .env   # 填入 DEVTO_API_KEY、QIITA_TOKEN
npm run syndicate -- --id i2c-trise-ack-trap --platforms devto,qiita --publish

# 确认无误后再公开
npm run syndicate -- --id i2c-trise-ack-trap --platforms devto,qiita --publish --live

npm run dev
# 仅本机：http://127.0.0.1:8787/tools/syndicate/
```

Token：

| 变量 | 获取 |
| --- | --- |
| `DEVTO_API_KEY` | [dev.to/settings/extensions](https://dev.to/settings/extensions) |
| `QIITA_TOKEN` | [qiita.com/settings/applications](https://qiita.com/settings/applications)（勾选 `write_qiita`） |

产出在 `syndicate-out/`（已 gitignore）。同一文章再次 `--publish` 会更新已记录的 remote id，不会重复开新帖。

首页是 Persona 3 Reload 风格暂停菜单（静态 HTML/CSS/JS，无框架）。未使用 Atlus 官方素材/字体/BGM。

- `/` 主菜单
- `/works/` 作品
- `/resume/` 简历
- `/blog/` 博客
- `/contact/` 联系
- `/ja/` … 日文版（同上路径加前缀，供日本搜索收录）

## 多语言（i18n）

- **中 / 英**：同一套 URL（`/`、`/blog/`…），右上角 `ZH | EN` 切换，写入 `localStorage`（`jh.locale`）
- **日文**：独立路径 `/ja/…`（静态 meta 为日文 + `hreflang`），日本浏览器首次访问会进 `/ja/`
- 文案形状：`{ zh, en, ja }`；缺键回退 `en` → `zh` → `ja`
- 改完页面 HTML 后跑：`npm run ja:pages`（生成 `/ja` 镜像）
- Search Console：提交 `sitemap.xml` 后，对关键 `/ja/blog/…` URL「请求编入索引」

| 文件 | 内容 |
| --- | --- |
| `js/i18n.js` | 检测 / `L` / `t` / `setLocale` / `/ja` 路径 |
| `data/ui.js` | 壳文案（导航、首页、空态…） |
| `data/works.js` / `data/posts.js` | 列表条目 |
| `data/resume.js` | 简历章节 |
| `data/articles/*.js` | 博文正文 |

页面壳用 `data-i18n="nav.works"` 等属性；动态列表由 `js/render.js` 渲染。

## 缓存（`_headers`）

合入 `main` 后随 Worker assets 上线。**以后改站不要加会命中 `/css` `/js` `/img` 的全站 `/*` Cache-Control**（Cloudflare 会把多条规则的头合并，叠两个 `max-age` 等于没优化）。

| 路径 | Cache-Control | 原因 |
| --- | --- | --- |
| `/`、`/works/*`、`/resume/*`、`/blog/*`、`/contact/*` | `max-age=0, must-revalidate` | 博客、文案一更就看见 |
| `/data/*` | `max-age=0, must-revalidate` | 列表与正文数据常改 |
| `/css/*`、`/js/*` | `max-age=604800`（7 天）+ `must-revalidate` | 壳资源；跳转可走磁盘缓存 |
| `/img/*` | `max-age=2592000`（30 天）+ `must-revalidate` | 图片少改 |

写博客 / 改正文：只动 `data/`、`blog/`、页面 HTML 即可，缓存规则不用改。  
刚改完 CSS/JS 若浏览器仍像旧的：硬刷新一次。  
新增顶级栏目目录时：在 `_headers` 里为该路径补一条 `max-age=0`（不要用 `/*`）。

## 版本

当前线上基线：**v1.10.0**

| 东西 | 规则 |
| --- | --- |
| `main` | 生产。合入后才算发布。 |
| 分支 | 从 `main` 拉：`feat/...`、`fix/...`、`release/vX.Y.Z` |
| PR | 所有改动都走 Pull Request，不要直推 `main` |
| tag | 合入 `main` 后打 `vX.Y.Z`，与这次发布对应 |

### 日常流程

```text
git checkout main && git pull
git checkout -b feat/短名
# 改完、commit、push
# 开 PR → 检查 → merge 进 main
git checkout main && git pull
git tag -a vX.Y.Z -m "简短说明"
git push origin vX.Y.Z
```

## 部署

线上 https://resume.tensorview.cc 是 Cloudflare Worker **`resume-tensorview-cc`**（assets-only，没有 `main` 脚本）。

合入 GitHub **不等于**上线：需要 Actions 里的 **Deploy** 成功（或本地 `npm run deploy`）。

### 合入 `main` 之后自动上线

1. Cloudflare → [API Tokens](https://dash.cloudflare.com/profile/api-tokens) → **Create Token** → 模板 **Edit Cloudflare Workers**（要能写 Workers，不能只用 DNS Edit）
2. 复制 token，在本机执行（只设一次）：
   ```bash
   gh secret set CLOUDFLARE_API_TOKEN --repo qlghmz/my-resume
   ```
   粘贴 token 后回车。仓库 Settings → Secrets → Actions 里应能看到同名 Secret。
3. 合入 `main`（或 Actions 里手动 **Run workflow** → Deploy）

PR 上只做 `wrangler deploy --dry-run`，不会改生产。Secret 缺失时 Deploy 会明确报错，不会静默失败。

### 本地先上线

```text
npx wrangler login
npm run deploy
```

不要把「只能改 DNS」的 token 设成 `CLOUDFLARE_API_TOKEN`，Wrangler 会优先用它然后部署失败。OAuth 过期就重新 `wrangler login`。

## SEO / 搜索收录

仓库已带：

| 文件 / 能力 | 作用 |
| --- | --- |
| `robots.txt` | 允许抓取，并指向站点地图 |
| `sitemap.xml` | 首页、作品、简历、博客列表与已发布文章 |
| 每页 `description` + Open Graph / Twitter | 搜索摘要与分享卡片 |
| `js/seo.js` | 按语言切换标题/描述；文章页用 lede + cover |
| 首页 / 简历 / 联系 | Person 结构化数据（JSON-LD） |

### 接入 Google / Bing（你只需做一次）

1. 打开 [Google Search Console](https://search.google.com/search-console) → 添加资源 `https://resume.tensorview.cc`
2. 验证方式选 **HTML 标签**，复制 `content="...."` 里的码
3. 打开 [Bing Webmaster](https://www.bing.com/webmasters) → 同样添加并拿 `msvalidate.01` 码
4. 在任意已部署页（建议 `index.html`）里，找到注释掉的：
   ```html
   <!-- Search Console: uncomment after you get verification codes
   <meta name="google-site-verification" content="PASTE_GOOGLE_CODE" />
   <meta name="msvalidate.01" content="PASTE_BING_CODE" />
   -->
   ```
   去掉注释，换成你的码，合入上线后再点控制台「验证」
5. 验证成功后，在控制台提交站点地图：  
   `https://resume.tensorview.cc/sitemap.xml`

新发博文时：写入 `data/posts.js`（非 draft）+ 文章 HTML，并在 `sitemap.xml` 加一条 `<url>`。

## 访问统计（产品化四层数据）

**需求文档：** [`docs/requirements/0012-analytics.md`](docs/requirements/0012-analytics.md)（REQ-0012-*）  
**目标、阶段基线、周/月复盘标准、月报模板：** 见 [`docs/analytics-playbook.md`](docs/analytics-playbook.md)（有 1～2 周数据后按此分析）。

个人站按 **产品** 维护：发现 → 阅读 → 行动 → 结果。工具组合（均免费档可用）：

| 层级 | 问什么 | 工具 | 后台入口 | 看什么 |
| --- | --- | --- | --- | --- |
| **发现** | 有没有被找到？ | Google Search Console | [search.google.com/search-console](https://search.google.com/search-console) | 搜索展示、点击、查询词、收录页 |
| **阅读** | 来了之后看不看？ | Cloudflare Web Analytics | CF → Analytics & Logs → **Web Analytics** | PV、Visits、Core Web Vitals、页面路径 |
| **阅读+行动** | 哪国/哪来/点什么？ | Umami（Hobby 免费） | [cloud.umami.is](https://cloud.umami.is) | **国家**（中/外）、Referrer、设备、浏览器、Events |
| **行动** | 有没有进一步动作？ | Umami Events + 页面路径 | Umami → Events / Pages | `goal_resume`、`click_github`、`article_scroll`… |
| **结果** | 对人生有没有用？ | **机会日志**（自建表格） | Notion / 飞书 / 本地 CSV | 面试、私信、合作、来源 |
| **互动** | 谁评论了？ | Giscus | GitHub → Discussions | 评论人与文章 |

代码：`data/analytics.js` + `js/analytics.js`（**Cloudflare + Umami 双栈**）。

### 为什么 Cloudflare 现在显示 0？

刚接入、访客少时正常。Web Analytics **不是实时秒出**，通常要：

1. 用**非本地**浏览器打开 https://resume.tensorview.cc（无痕/手机流量更好）
2. 等 **15 分钟～24 小时** 再刷新仪表盘
3. 排除机器人已默认开启（Exclude bots = Yes）

有数据后，CF 仪表盘可看：**Visits、Page views、Countries（国家）、Referrers、Pages、Core Web Vitals**。

### 接入步骤（CLI）

**① Cloudflare（已接）** — 性能 + 基础 PV

**② Umami（建议接）** — 国家/来源/事件（Hobby 免费，**不需要 Pro API**）

1. [cloud.umami.is](https://cloud.umami.is) → **Add website** → 域名 `resume.tensorview.cc`
2. 复制 **Website ID**（UUID，在网站 Settings 里）
3. 执行：

   ```powershell
   npm run setup:analytics -- --token=你的CF_token --umami-id=你的UUID --deploy
   ```

**③ Search Console（发现层，必做）**

按上文 **SEO / 搜索收录** 验证并提交 `sitemap.xml`。

### Umami 已追踪事件（行动层）

| 事件 | 含义 |
| --- | --- |
| `goal_resume` / `goal_contact` / `goal_blog`… | 进入栏目 |
| `goal_article` | 打开文章（含 slug） |
| `article_scroll` | 阅读深度 25/50/75/90% |
| `click_github` / `click_email` | 外链转化 |
| `work_click` / `blog_open` | 作品 / 博文入口 |
| `article_cta` | 文末导流（简历 / 联系 / 相关作品） |
| `nav_click` / `lang_switch` | 导航与语言 |

Umami **Countries** 页可看 China / United States 等占比（回答「中国人还是外国人」）。

**站长自排除（避免自刷污染）：** 浏览器控制台 `localStorage.setItem('jh.statsExclude','1')`；恢复：`removeItem`。

### 安全说明

- CF token、Umami Website ID 为**公开追踪 id**，可写进仓库
- **不要**提交 Cloudflare/Umami **登录密码**或带写权限的 API Token
- `data/analytics.js` 里 `umami.enabled: false` 可单独关闭行为统计

### 对外推广（可选 UTM）

```text
https://resume.tensorview.cc/blog/rk3588-rga-multi-camera?utm_source=v2ex&utm_medium=post
```

Umami / CF Referrers 可看到来源。
