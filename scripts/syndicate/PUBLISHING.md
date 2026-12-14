# 博客发布记录

更新于 2026 年 12 月 14 日。主站保存原文，平台账号用于展示实际做过的项目和工程经验。

博客分发目前暂停。下方保留此前的渠道安排，恢复前先核对远端已发布文章、待发布安排和草稿，再按当前状态补缺。带账号状态和草稿链接的操作台账存于本地 `docs/syndication-platform-status.md`。关于官方同步助手、草稿与公开发布的能力边界，见[工具调研](../../docs/blog-distribution-research.md)。

## 发布顺序

1. **LinkedIn** 优先发布英文短帖，每条讲一个具体问题，附演示、架构图、实测或原文链接。使用 Upload-Post 的 `default` 配置和 [`jh d` 个人账号](https://www.linkedin.com/in/jh-d-b415983a3)。这批旧文采用一天一篇的排期。
2. **DEV Community** 发布英文技术长文、项目复盘和开源发布。使用现有的 [`lanyangyang` 账号](https://dev.to/lanyangyang)，转载时将 `canonical_url` 指向主站。更新旧文前按下表核对文章 ID。
3. **Qiita** 用于日文技术实战。I2C 排障和 RK3588 相机已公开，后续按题材选发，注明环境、复现条件和原文。[Qiita API](https://qiita.com/api/v2/docs) · [写作指南](https://help.qiita.com/ja/articles/qiita-article-guideline)
4. **博客园** 是下一站国内 API 账号，适合嵌入式排障和工程教程，先试 I2C。官方后台 API 支持个人访问令牌和 Markdown，仓库目前可以导出博客园稿件，API 发布仍需接入。[博客园后台 API](https://www.cnblogs.com/cmt/articles/19246558)
5. **掘金、CSDN、V2EX** 按题材使用。掘金适合 TensorView 等 AI 应用与 Web 工程复盘，CSDN 适合可搜索的嵌入式排障。掘金和 CSDN 走 Markdown 导出，V2EX 的 VXNA 已通过主站 Atom Feed 收录。[掘金](https://juejin.cn/) · [V2EX 收录确认](https://origin.v2ex.com/t/1241822)

只有出现明确的额外受众或素材时再扩渠道。SaaS 上线、定价和收款复盘可考虑 [Indie Hackers](https://www.indiehackers.com/tech)。有明确日本读者需求的技术长文可考虑 [Zenn](https://zenn.dev/guideline)。

- **Medium** — 可试发一篇面向更广泛读者的 SaaS 或 AI 交付复盘。导入后检查图片、代码和 canonical。[导入说明](https://help.medium.com/hc/en-us/articles/214550207-Importing-a-post-to-Medium)
- **Hashnode** — 如要试一个额外的英文技术博客平台，可以选一篇工程长文测试，发布时填写原文地址。[转载设置](https://github.com/Hashnode/support/blob/main/docs/write-an-article.md)
- **Stack Overflow / Stack Exchange** — 用于回答具体技术问题。先查现有问答，答案直接给出解决过程。确实需要引用自己的博客时，注明作者关系。Stack Overflow 禁止发布生成式 AI 撰写或改写的问答。[自问自答](https://stackoverflow.com/help/self-answer) · [推广规则](https://stackoverflow.com/help/promotion) · [AI 内容规则](https://stackoverflow.com/help/gen-ai-policy)
- **Show HN** — 等作品可试用或开源后再展示，准备一个容易运行的 Demo 和一段工程说明。[Show HN 规则](https://news.ycombinator.com/showhn.html)

## 国内平台接入计划

- **博客园**先接官方博客后台 API。个人访问令牌从账号中心生成，接入时从本地 `.env` 读取 `CNBLOGS_TOKEN`。先查目标账号里有无同题旧帖，用 Linux I2C 排障测试 Markdown 草稿和渲染。获得文章 ID 后立即记录，公开提交后查审核状态和公开链接。请求超时先到后台查是否已创建，再决定是否重试。已有文章的更新方式待接入验证。[令牌设置](https://account.cnblogs.com/settings/tokens) · [博客后台 API](https://www.cnblogs.com/cmt/articles/19246558)
- **CSDN**用现有脚本导出中文 Markdown，再通过创作中心保存草稿、预览和提交。首篇选 RK3588 三路相机，标题包含 RK3588、RGA 和多路预览，正文保留输入链路图、实施条件及原文出处。公开后补记链接。当前未确认适用于个人博客的公开发文 API。[CSDN 创作中心](https://mp.csdn.net/mp_blog/creation/editor) · [官方博客指南](https://gitcode.csdn.net/6aa0d19d1a35784c842039e8.html)
- **掘金**先用创作者中心提交 TensorView 的 AI 视频工程复盘。开头放演示和应用场景，再讲实现和 GPU 加速落点，分类和标签按后台选项填写。当前未确认适用于个人账号的公开发文 API。[稀土掘金](https://juejin.cn/)
- **征文**按活动的首发与转载规则单独排期。AtomGit「码动四季」冬季征稿留一篇从未在其他平台正式发布的原创稿，建议写发布工具的查重、状态回查和失败恢复，截稿时间为 2027 年 2 月 19 日 23:59。[官方征稿规则](https://gitcode.csdn.net/6b0ff132e5f4ca4eff959cfb.html)

## 新文章的发布入口

可以直接说「同步新博客 `<文章 ID 或主站链接>`，先约 LinkedIn，再发 DEV」。需要指定发布日期时附上香港时间。日本读者相关的技术实战可以加上「同时发 Qiita」，中文工程复盘可以加上目标平台名。

1. 核对主站文章已经公开，取原文地址和可公开的图片或演示。主站更新时随站点发布流程刷新 Atom Feed。
2. 先查发布记录、排期队列及目标账号的文章列表。已有公开帖时用原帖更新，已有排期时用原任务编辑。找不到旧记录时先查原文地址或标题，避免重发。
3. LinkedIn 通过 Upload-Post 发英文短帖。DEV 通过本地 API 发英文长文，设置 `canonical_url`。Qiita 发日文技术稿并附原文。中文渠道使用中文稿。
4. 回查排期或公开页面。在本表记下文章 ID、平台状态、时间及远端 ID 或公开链接。API 报错或结果不明确时，先核对队列或远端文章，再决定是否重试。

现有本地命令可以一条命令为新文生成平台稿。`--publish` 发送 DEV 草稿和 Qiita 限定公开稿，`--live` 公开发布。只选已经连接且本次要发的平台。LinkedIn 由 Upload-Post 单独排期，博客园、掘金和 CSDN 当前是导出稿件。

```text
npm run syndicate -- --id <文章ID> --platforms devto,qiita,cnblogs,juejin,csdn
npm run syndicate -- --id <文章ID> --platforms devto --live
```

## 现有文章

LinkedIn 预约时间均为香港时间。发布后补记帖子链接。作者确认发过的两篇待补原帖链接。

| 主站文章 | LinkedIn | DEV Community | Qiita |
| --- | --- | --- | --- |
| [AI 视频创作引擎](https://resume.tensorview.cc/blog/ai-video-creation-engine.html) | 作者确认已发 | [已发布](https://dev.to/lanyangyang/reimagining-video-creation-with-ai-gpu-acceleration-3205) · `4674480` | 后续按题材选发 |
| [RK3588 三路相机](https://resume.tensorview.cc/blog/rk3588-rga-multi-camera.html) | 作者确认已发 | [已发布](https://dev.to/lanyangyang/architecting-high-performance-multi-camera-streaming-with-rga-hardware-acceleration-3aia) · `4674473` | [已公开，12 月 13 日](https://qiita.com/jdong8464/items/0bdaba905c0eaa281758) · `0bdaba905c0eaa281758` |
| [Linux I2C 排障](https://resume.tensorview.cc/blog/i2c-trise-ack-trap.html) | 已约 12 月 14 日 20:30 | [已发布](https://dev.to/lanyangyang/embedded-linux-i2c-debugging-how-a-register-dump-saved-me-from-an-invisible-timing-trap-1cp9) · `4674404` | [已公开，12 月 13 日](https://qiita.com/jdong8464/items/cd2d3dd0bc777cb0b308) · `cd2d3dd0bc777cb0b308` |
| [SaaS 海外收款 / Creem](https://resume.tensorview.cc/blog/saas-creem-payments.html) | 已约 12 月 15 日 20:30 | [已发布，12 月 13 日](https://dev.to/lanyangyang/how-i-launched-international-saas-billing-with-creem-4knh) · `5252930` | — |
| [Flask + 七牛私有下载站](https://resume.tensorview.cc/blog/secure-download-site-flask-qiniu.html) | 已约 12 月 16 日 20:30 | [已发布](https://dev.to/lanyangyang/how-i-ship-a-controlled-download-site-html-private-object-storage-vps-24f7) · `4674338` | — |
| [淘宝外包群接单复盘](https://resume.tensorview.cc/blog/taobao-outsource-group-half-year.html) | 已约 12 月 17 日 20:30 | [已发布](https://dev.to/lanyangyang/six-months-in-taobao-outsource-groups-the-flow-and-the-traps-29ln) · `4674393` | — |
| [用 AI 做外包交付](https://resume.tensorview.cc/blog/outsource-ai-side-hustle-part-2.html) | 已约 12 月 18 日 20:30 | [已发布](https://dev.to/lanyangyang/outsourcing-part-2-ai-side-jobs-on-the-web-where-money-and-pain-come-from-3161) · `4674339` | — |

## 补发和账号准备

- DEV API 已在 2026 年 12 月 13 日验证为 `lanyangyang` 账号，Creem 已补发。更换密钥时，在 [DEV API Keys](https://dev.to/settings/extensions) 创建后填入本地 `.env` 的 `DEVTO_API_KEY`。补发前按原文地址或标题查公开和未公开文章，发布后核对文章作者、公开地址和 canonical。
- Qiita API 已在 2026 年 12 月 13 日验证为 `jdong8464` 账号，读写权限均已验证，两篇日文技术稿已公开。更换令牌时，在 [Qiita 应用设置](https://qiita.com/settings/applications) 开通 `read_qiita` 和 `write_qiita`，在本地 `.env` 使用 `QIITA_TOKEN`。
- 通过网站发布的旧文从原帖编辑。使用本地脚本编辑旧文时，先确保 `syndicate-out/<文章 ID>/<平台>.json` 里的 `remote.id` 对应原帖。脚本通过该 ID 选择更新操作。

润色后的稿件保存在本地 `syndicate-out/`，文件名为 `devto-ready.md` 或 `qiita-ready.md`。使用这些稿件补发。以下命令可以重新导出普通版本，用于对照原文。该目录由 Git 忽略。

```text
npm run syndicate -- --id saas-creem-payments --platforms devto
npm run syndicate -- --id i2c-trise-ack-trap --platforms qiita
npm run syndicate -- --id rk3588-rga-multi-camera --platforms qiita
```
