import { marked } from 'marked'

import categoriesRaw from '../data/categories.json'
import filmsRaw from '../data/films.json'
import galleryRaw from '../data/gallery.json'
import siteRaw from '../data/site.json'

import type {
  Article,
  CategoriesData,
  FilmsData,
  GalleryData,
  GalleryItem,
  SiteData,
} from './types'

export const site = siteRaw as unknown as SiteData
export const galleryData = galleryRaw as unknown as GalleryData
export const filmsData = filmsRaw as unknown as FilmsData
export const categories = categoriesRaw as unknown as CategoriesData

/** public/ 下的静态资源统一走 BASE_URL，子路径部署也不会 404 */
export const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

export const imageUrl = (file: string) => assetUrl(`images/${file}`)

/** 列表卡片用小尺寸缩略图，进灯箱再取原图，弱网下也能一下铺满 */
export const imageThumbUrl = (file: string) => assetUrl(`images/thumbs/${file}`)

/** 备用图源：GitHub Pages 在国内常常拉图很慢，失败时切到 jsDelivr */
export const imageFallbackUrl = (file: string) =>
  `https://testingcf.jsdelivr.net/gh/Kyuu789/funny@main/public/images/${file}`

export const galleryItems: GalleryItem[] = galleryData.items

/**
 * 文章正文存放在 src/content/articles/*.md，
 * 标题、日期、分类、标签、封面等元信息写在 frontmatter 里。
 * 这里在构建时读取（Vite 的 import.meta.glob 只在编译期生效，不需要后端）。
 */
const markdownFiles = import.meta.glob('../content/articles/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

/**
 * 浏览器端安全的极简 frontmatter 解析（不依赖 Buffer / Node API），
 * 支持 key: value 与 tags: [a, b] 两种写法。
 */
const parseFrontmatter = (raw: string) => {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  const data: Record<string, unknown> = {}
  if (!match) return { data, body: raw.trim() }

  match[1].split(/\r?\n/).forEach((line) => {
    const at = line.indexOf(':')
    if (at === -1) return
    const key = line.slice(0, at).trim()
    const value = line.slice(at + 1).trim()
    if (!key || !value) return
    if (value.startsWith('[') && value.endsWith(']')) {
      data[key] = value
        .slice(1, -1)
        .split(',')
        .map((part) => part.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean)
    } else {
      data[key] = value.replace(/^["']|["']$/g, '')
    }
  })

  return { data, body: match[2].trim() }
}

const stripFrontmatter = (raw: string) => {
  const { data, body } = parseFrontmatter(raw)
  const paragraphs = body
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.replace(/\n/g, ' ').trim())
    .filter(Boolean)
  return { data, body, paragraphs }
}

export const articles: Article[] = Object.entries(markdownFiles)
  .map(([path, raw]) => {
    const slug = path.split('/').pop()!.replace(/\.md$/, '')
    const { data, body, paragraphs } = stripFrontmatter(raw)
    const title = String(data.title ?? slug)
    const date = String(data.date ?? '')
    const dateLabel = String(
      data.dateLabel ??
        (date ? date.replace(/-/g, '.') : ''),
    )
    const category = String(data.category ?? 'short')
    const categoryLabel = String(data.categoryLabel ?? '')
    const tags = Array.isArray(data.tags) ? (data.tags as string[]) : []
    const cover = data.cover ? String(data.cover) : undefined
    const excerpt = String(
      data.excerpt ?? paragraphs[0]?.slice(0, 96) ?? '',
    )
    const html = marked.parse(body, { async: false }) as string

    return {
      slug,
      title,
      date,
      dateLabel,
      category,
      categoryLabel,
      tags,
      cover,
      excerpt,
      html,
      bodyParagraphs: paragraphs,
    }
  })
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export const getArticle = (slug: string) =>
  articles.find((article) => article.slug === slug)
