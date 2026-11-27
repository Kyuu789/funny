import ArticleCard from '../components/ArticleCard'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { articles, site } from '../lib/content'

export default function Articles() {
  return (
    <section className="px-5 pb-6 pt-28 md:px-8 md:pt-36">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHead {...site.sections.articlesIndex} />
        </Reveal>

        <div className="mt-10 grid max-w-[860px] gap-6 md:gap-8">
          {articles.map((article, index) => (
            <Reveal key={article.slug} delay={index * 0.06}>
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>

        {articles.length === 0 && (
          <p className="mt-10 text-[13px] tracking-[.14em] text-ink/50">
            还没有写下的文字。
          </p>
        )}
      </div>
    </section>
  )
}
