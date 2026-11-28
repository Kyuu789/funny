export interface NavItem {
  label: string
  path: string
}

export interface HeroCta {
  label: string
  path: string
}

export interface HeroData {
  kickerEn: string
  kicker: string
  headlineLine1: string
  headlineLine2: string
  highlight: string
  subLines: string[]
  primaryCta: HeroCta
  secondaryCta: HeroCta
}

export interface SectionCopy {
  kicker: string
  title: string
  description: string
}

export interface NoteCopy {
  kicker: string
  quote: string
}

export interface AboutBlock {
  heading: string
  paragraphs?: string[]
  list?: string[]
}

export interface AboutData {
  kicker: string
  title: string
  sub: string
  blocks: AboutBlock[]
  quote: string
}

export interface SiteData {
  name: string
  nameEn: string
  title: string
  description: string
  hero: HeroData
  nav: NavItem[]
  sections: {
    images: SectionCopy
    articles: SectionCopy
    note: NoteCopy
    gallery: SectionCopy
    articlesIndex: SectionCopy
  }
  footer: string[]
  about: AboutData
}

export interface GalleryItem {
  id: string
  /** 一个作品可以包含多张图，第一张作为封面 */
  files: string[]
  title: string
  category: string
  categoryLabel: string
  date: string
  description: string
  alt: string
}

export interface GalleryData {
  items: GalleryItem[]
}

export interface FilmItem {
  id: string
  title: string
  category?: string
  date?: string
  description?: string
  cover?: string
  /** 本地视频：放在 public/videos/ 下，例如 videos/xxx.mp4 */
  src?: string
  /** 大文件请用外部托管链接，不要塞进仓库 */
  externalUrl?: string
  alt?: string
}

export interface FilmsData {
  items: FilmItem[]
}

export interface Category {
  id: string
  label: string
}

export interface CategoriesData {
  image: Category[]
  article: Category[]
}

export interface Article {
  slug: string
  title: string
  date: string
  dateLabel: string
  category: string
  categoryLabel: string
  tags: string[]
  cover?: string
  excerpt: string
  html: string
  bodyParagraphs: string[]
}
