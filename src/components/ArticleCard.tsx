import { Link } from 'react-router-dom'
import PaperCard from './PaperCard'
import type { Article } from '../lib/types'

interface Props {
  article: Article
}

export default function ArticleCard({ article }: Props) {
  return (
    <Link
      to={`/articles/${article.slug}`}
      className="group block transition-transform duration-500 hover:-translate-y-1"
    >
      <PaperCard tape="right" innerClassName="px-6 py-7 md:px-10 md:py-9">
        <p className="text-[11px] uppercase tracking-[.3em] text-gold">
          {article.categoryLabel}
        </p>
        <h3 className="mb-2.5 mt-3 font-serif text-[21px] tracking-[.06em] text-ink md:text-[24px]">
          {article.title}
        </h3>
        <p className="text-[14px] leading-[2.05] tracking-[.03em] text-ink-soft">
          {article.excerpt}
        </p>
        <div className="mt-5 flex items-center justify-between text-[11.5px] tracking-[.16em] text-ink-faint">
          <span>
            {article.dateLabel} · 约 {article.bodyParagraphs.join('').length} 字
          </span>
          <span className="border-b border-gold/40 pb-0.5 text-ink-soft group-hover:border-gold">
            阅读全文
          </span>
        </div>
      </PaperCard>
    </Link>
  )
}
