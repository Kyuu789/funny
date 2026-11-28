# 自留地 · funny

私人图文小说欣赏站。**纯静态、零后端**：React + TypeScript + Vite + Tailwind CSS + Framer Motion，由 GitHub Actions 自动构建并部署到 GitHub Pages。

线上地址：**https://kyuu789.github.io/funny/**

- 没有后台管理系统、没有数据库、没有服务器、没有登录，也没有任何付费后端服务
- 所有内容都通过 GitHub 仓库文件管理，随时可以让我直接改仓库加内容
- 访客只能浏览，站点内没有任何上传 / 投稿 / 评论入口

---

## 技术栈

| 层 | 选型 |
| --- | --- |
| 框架 | React 19 + TypeScript |
| 构建 | Vite 7（`base = /funny/`，支持 Pages 子路径） |
| 样式 | Tailwind CSS v4（设计令牌见 `src/index.css` 的 `@theme`） |
| 动效 | Framer Motion（入场、卡片悬浮、灯箱） |
| 路由 | React Router 的 `HashRouter`（`/#/images`，静态托管无需 404 回退） |
| 部署 | GitHub Actions → `actions/deploy-pages` |

---

## 目录结构

```
.
├── public/
│   ├── images/                 所有图片（WebP，文件名用英文/数字）
│   ├── videos/                 所有本地视频（MP4，大文件用外链，见下）
│   └── favicon.svg
├── src/
│   ├── content/articles/       Markdown 文章（一篇一个 .md）
│   ├── data/
│   │   ├── site.json           站点基础信息 / 导航 / 文案 / 关于页
│   │   ├── gallery.json        图片作品清单
│   │   ├── films.json          视频作品清单
│   │   └── categories.json     图片与文章的分类、标签
│   ├── components/             导航、纸卡、灯箱、卡片等组件
│   ├── pages/                  首页 / 图片集 / 小说集 / 阅读页 / 关于
│   ├── lib/content.ts          读取 JSON + Markdown、拼接资源地址
│   └── index.css               设计令牌、手撕纸、胶带、背景纹理
├── .github/workflows/deploy.yml
├── vite.config.ts
└── README.md
```

内容与组件完全分离：**不要在 React 组件里写死图片路径或文章正文**。

---

## 本地开发

```bash
npm install
npm run dev        # http://localhost:5173/funny/
npm run build      # 产物在 dist/
npm run preview    # 本地预览构建产物
```

`vite.config.ts` 里的 `base = '/funny/'` 必须与仓库名一致；换仓库名时改这一处，或构建时用 `BASE_PATH=/新仓库名/ npm run build`。

---

## 加图片（可批量）

1. 把图片放进 `public/images/`，文件名用英文或数字，例如 `20261128-mist-01.webp`。
2. 建议先压成 WebP（长边 ≤1600px，质量 82）：

```bash
for f in *.png *.jpg; do
  n="${f%.*}"; convert "$f" -resize '1600x1600>' -strip -quality 82 "public/images/$n.webp"
done
```

3. 在 `src/data/gallery.json` 的 `items` 数组里加一条（越靠前越显眼，首页只取前 3 条）。`files` 可以放多张图，**第一张就是封面**，灯箱里左右键会在同一作品内翻页：

```json
{
  "id": "20261128-mist-01",
  "files": ["20261128-mist-01.webp"],
  "title": "雾里的森林",
  "category": "forest",
  "categoryLabel": "森林",
  "date": "2026.11.28",
  "description": "一句你会想留下的话。",
  "alt": "低饱和奶油绿的浓雾森林，远处树影朦胧"
}
```

`category` 取自 `src/data/categories.json` 的 `image` 列表。`alt` 用来给读屏软件描述画面，写完顺手检查。

4. 提交即自动部署：

```bash
git add public/images src/data/gallery.json
git commit -m "新增图片：雾里的森林"
git push
```

Pages 构建约 1 分钟。

---

## 加文章

在 `src/content/articles/` 新建一个 `.md`，文件名就是阅读页地址（`/#/articles/文件名`）。开头写 frontmatter：

```md
---
title: 雾散之前
date: 2026-11-24
dateLabel: 2026.11.24
category: short
categoryLabel: 短篇 · 梦境
tags: [短篇, 梦境, 独处]
cover: images/forest-fog.webp
excerpt: 列表页显示的一小段开头。
---

正文第一段……

正文第二段……
```

- `category` 取自 `categories.json` 的 `article`
- 段落之间空一行，字数和日期由页面自动显示
- 列表按日期倒序排，最新的在最前

---

## 加视频

`src/data/films.json` 的结构：

```json
{
  "items": [
    {
      "id": "film-01",
      "title": "雾中的小径",
      "category": "dream",
      "date": "2026.11.28",
      "description": "一支两分钟的雾林短片。",
      "cover": "images/mist-path.webp",
      "src": "videos/mist-path.mp4",
      "externalUrl": "https://example.com/video.mp4",
      "alt": "雾气中的森林小径"
    }
  ]
}
```

- `src` 用于 `public/videos/` 里的本地视频
- `externalUrl` 用于外部托管链接
- **单个视频超过 50–100 MB 时不要塞进仓库**（GitHub 单文件上限 100 MB，仓库建议 <1 GB），改用外部托管（B 站 / YouTube / 对象存储）并把链接填到 `externalUrl`
- 当前视频板块是预留结构：有作品时再决定是否在页面上增加「视频」页

---

## 部署

推送到 `main` 后，`.github/workflows/deploy.yml` 会：

1. `npm ci` 安装依赖
2. `npm run build` 生成 `dist/`
3. 用 `upload-pages-artifact` + `deploy-pages` 发布到 Pages

仓库的 Settings → Pages → Source 需为 **GitHub Actions**（已配置好，一般不用动）。

---

## 关于存储

- 图片全部 WebP，5 张约 460 KB
- 站点产物体积约 0.5 MB（JS 约 150 KB gzip）
- GitHub Pages 单站 1 GB / 每月 100 GB 流量，目前占用不到 0.1%
</cd>
