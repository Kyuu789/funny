import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'

import PaperCard from '../components/PaperCard'
import { getArticle } from '../lib/content'

export default function ArticleDetail() {
  const { slug = '' } = useParams()
  const article = getArticle(slug)

  useEffect(() => {
    if (article) document.title = `${article.title} · 自留地`
    return () => {
      document.title = '自留地 · 梦境、画面与文字'
    }
  }, [article])

  if (!article) {
    return (
      <section className="px-5 pb-10 pt-32 text-center md:pt-40">
        <p className="font-serif text-[20px] tracking-[.1em] text-ink/70">
          没有找到这篇文字。
        </p>
        <Link
          to="/articles"
          className="mt-6 inline-block border-b border-gold/40 pb-1 text-[12.5px] tracking-[.2em] text-ink/75"
        >
          回到小说集
        </Link>
      </section>
    )
  }

  return (
    <section className="px-5 pb-8 pt-28 md:px-8 md:pt-36">
      <div className="mx-auto max-w-[800px]">
        <Link
          to="/articles"
          className="mb-8 inline-flex items-center gap-2 text-[12px] tracking-[.2em] text-ink/60 transition hover:text-ink"
        >
          ← 回到小说集
        </Link>

        <PaperCard tape="left" innerClassName="px-6 py-11 md:px-16 md:py-16">
          <p className="text-[11px] uppercase tracking-[.3em] text-gold">
            {article.categoryLabel}
          </p>
          <h1 className="mb-2.5 mt-4 font-serif text-[28px] leading-[1.6] tracking-[.08em] text-ink md:text-[38px]">
            {article.title}
          </h1>
          <p className="mb-9 text-[11.5px] tracking-[.18em] text-ink-faint">
            {article.dateLabel} · 约 {article.bodyParagraphs.join('').length} 字
          </p>
          <div className="mb-9 h-px w-[46px] bg-gold/70" />

          <div
            className="reader-body"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />

          <p className="mt-14 text-center text-[12px] tracking-[.4em] text-gold">· 完 ·</p>
        </PaperCard>
      </div>
    </section>
  )
}
