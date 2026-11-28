import { useMemo, useState } from 'react'

import ImageCard from '../components/ImageCard'
import Lightbox from '../components/Lightbox'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { categories, galleryItems, site } from '../lib/content'

const ALL = 'all'

export default function Gallery() {
  const [active, setActive] = useState<string>(ALL)
  const [lightbox, setLightbox] = useState({ work: -1, img: 0 })

  const items = useMemo(
    () =>
      active === ALL
        ? galleryItems
        : galleryItems.filter((item) => item.category === active),
    [active],
  )

  return (
    <section className="px-5 pb-6 pt-28 md:px-8 md:pt-36">
      <div className="mx-auto max-w-[1180px]">
        <Reveal>
          <SectionHead {...site.sections.gallery} />
        </Reveal>

        <Reveal delay={0.08} className="mt-8 flex flex-wrap items-center gap-2.5">
          {[{ id: ALL, label: '全部' }, ...categories.image].map((cat) => {
            const on = active === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActive(cat.id)
                  setLightbox({ work: -1, img: 0 })
                }}
                className={[
                  'border px-4 py-1.5 text-[12px] tracking-[.16em] transition',
                  on
                    ? 'border-gold/60 bg-white/70 text-ink'
                    : 'border-gold/25 text-ink/55 hover:border-gold/50 hover:text-ink/80',
                ].join(' ')}
              >
                {cat.label}
              </button>
            )
          })}
        </Reveal>

        <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-8">
          {items.map((item, index) => (
            <Reveal key={`${active}-${item.id}`} delay={index * 0.05}>
              <ImageCard item={item} index={index} onOpen={(index) => setLightbox({ work: index, img: 0 })} />
            </Reveal>
          ))}
        </div>

        {items.length === 0 && (
          <p className="mt-10 text-[13px] tracking-[.14em] text-ink/50">
            这个分类下还没有画面。
          </p>
        )}
      </div>

      <Lightbox
        items={items}
        workIndex={lightbox.work}
        imgIndex={lightbox.img}
        onClose={() => setLightbox({ work: -1, img: 0 })}
        onStep={(delta) =>
          setLightbox((current) => {
            if (current.work < 0 || !items.length) return current
            const work = items[current.work]
            const nextImg = current.img + delta
            if (nextImg >= 0 && nextImg < work.files.length) {
              return { work: current.work, img: nextImg }
            }
            const nextWork = (current.work + delta + items.length) % items.length
            return {
              work: nextWork,
              img: delta > 0 ? 0 : items[nextWork].files.length - 1,
            }
          })
        }
      />
    </section>
  )
}
