import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

import ArticleCard from '../components/ArticleCard'
import Cloud from '../components/Cloud'
import ImageCard from '../components/ImageCard'
import Lightbox from '../components/Lightbox'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { articles, galleryItems, site } from '../lib/content'
import { useMemo, useState } from 'react'

export default function Home() {
  const reduced = useReducedMotion()
  const { hero, sections } = site
  const previewImages = useMemo(() => galleryItems.slice(0, 3), [])
  const previewArticles = useMemo(() => articles.slice(0, 2), [])
  const [lightbox, setLightbox] = useState({ work: -1, img: 0 })

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.1, delay, ease: [0.2, 0.8, 0.2, 1] as const },
        }

  return (
    <>
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-24 pt-24 text-center md:px-8 md:pb-32">
        <div className="hero-veil pointer-events-none absolute inset-0" />

        {!reduced && (
          <>
            <motion.div
              className="pointer-events-none absolute left-[5%] top-[15%] hidden w-[190px] opacity-30 md:block"
              animate={{ x: [0, 16, 0] }}
              transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Cloud className="w-full" />
            </motion.div>
            <motion.div
              className="pointer-events-none absolute right-[8%] top-[24%] hidden w-[140px] opacity-25 md:block"
              animate={{ x: [0, -14, 0] }}
              transition={{ duration: 27, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Cloud className="w-full" />
            </motion.div>
          </>
        )}
        <Cloud className="pointer-events-none absolute left-[4%] top-[18%] w-[118px] opacity-25 md:hidden" />

        <div className="relative z-10 w-full max-w-[1040px]">
          <motion.p
            {...fade(0.2)}
            className="mb-6 text-[10px] uppercase tracking-[.26em] text-gold md:mb-8 md:text-[11.5px] md:tracking-[.5em]"
          >
            <span className="hidden md:inline">{hero.kickerEn} · </span>
            {hero.kicker}
          </motion.p>

          <motion.h1
            {...fade(0.45)}
            className="font-serif text-[23px] leading-[1.8] tracking-[.05em] text-[#24302A] md:text-[52px] md:leading-[1.62] md:tracking-[.1em]"
            style={{ textShadow: '0 2px 24px rgba(255,255,255,.65)' }}
          >
            {hero.headlineLine1.split(hero.highlight)[0]}
            <em className="not-italic text-sage-deep">{hero.highlight}</em>
            {hero.headlineLine1.split(hero.highlight)[1] ?? ''}
            <br className="hidden md:block" />
            <span className="md:mt-2 md:block">{hero.headlineLine2}</span>
          </motion.h1>

          <motion.div {...fade(0.9)} className="mx-auto my-9 h-[74px] w-px bg-[linear-gradient(180deg,transparent,#A99565,transparent)] md:my-11" />

          <motion.p
            {...fade(1.05)}
            className="text-[13px] leading-[2.1] tracking-[.16em] text-ink/70 md:text-[14.5px] md:tracking-[.26em]"
          >
            {hero.subLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </motion.p>

          <motion.div {...fade(1.25)} className="mt-10 flex flex-wrap justify-center gap-4 md:mt-14">
            <Link
              to={hero.primaryCta.path}
              className="inline-flex items-center border border-transparent bg-mint-300 px-7 py-3.5 text-[13px] tracking-[.22em] text-[#243128] transition hover:-translate-y-0.5 hover:bg-mint-200"
            >
              {hero.primaryCta.label}
            </Link>
            <Link
              to={hero.secondaryCta.path}
              className="inline-flex items-center border border-gold/55 bg-white/55 px-7 py-3.5 text-[13px] tracking-[.22em] text-[#2B3730] backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/85"
            >
              {hero.secondaryCta.label}
            </Link>
          </motion.div>
        </div>

        <div className="grass-strip pointer-events-none absolute inset-x-0 bottom-0" />
      </section>

      <section id="pictures" className="px-5 pt-20 md:px-8 md:pt-24">
        <div className="mx-auto max-w-[1180px]">
          <Reveal>
            <SectionHead {...sections.images} />
          </Reveal>

          <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-8">
            {previewImages.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <ImageCard
                  item={item}
                  index={index}
                  onOpen={(i) => setLightbox({ work: i, img: 0 })}
                />
              </Reveal>
            ))}
          </div>

          <Link
            to="/images"
            className="mt-4 inline-block border-b border-gold/40 pb-1.5 text-[13px] tracking-[.2em] text-ink/85 transition hover:border-gold"
          >
            看全部图片 →
          </Link>
        </div>
      </section>

      <section id="words" className="px-5 pt-24 md:px-8 md:pt-28">
        <div className="mx-auto max-w-[1180px]">
          <Reveal>
            <SectionHead {...sections.articles} />
          </Reveal>

          <div className="mt-10 grid max-w-[860px] gap-6 md:gap-8">
            {previewArticles.map((article, index) => (
              <Reveal key={article.slug} delay={index * 0.06}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>

          <Link
            to="/articles"
            className="mt-5 inline-block border-b border-gold/40 pb-1.5 text-[13px] tracking-[.2em] text-ink/85 transition hover:border-gold"
          >
            读全部文字 →
          </Link>
        </div>
      </section>

      <section className="px-5 pt-24 md:px-8 md:pt-32">
        <Reveal className="mx-auto max-w-[760px] text-center">
          <div className="mb-5 flex items-center justify-center gap-3 text-[11px] uppercase tracking-[.42em] text-gold">
            <span className="h-px w-[34px] bg-gold/40" />
            {sections.note.kicker}
            <span className="h-px w-[34px] bg-gold/40" />
          </div>
          <p className="whitespace-pre-line font-serif text-[18px] leading-[2.1] tracking-[.08em] text-ink/75 md:text-[23px]">
            “{sections.note.quote}”
          </p>
        </Reveal>
      </section>

      <Lightbox
        items={previewImages}
        workIndex={lightbox.work}
        imgIndex={lightbox.img}
        onClose={() => setLightbox({ work: -1, img: 0 })}
        onStep={(delta) =>
          setLightbox((current) => {
            if (current.work < 0 || !previewImages.length) return current
            const work = previewImages[current.work]
            const nextImg = current.img + delta
            if (nextImg >= 0 && nextImg < work.files.length) {
              return { work: current.work, img: nextImg }
            }
            const nextWork =
              (current.work + delta + previewImages.length) % previewImages.length
            return {
              work: nextWork,
              img: delta > 0 ? 0 : previewImages[nextWork].files.length - 1,
            }
          })
        }
      />
    </>
  )
}
