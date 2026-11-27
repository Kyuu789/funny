import { useState } from 'react'

import PaperCard from '../components/PaperCard'
import SectionHead from '../components/SectionHead'
import { assetUrl, filmsData, imageUrl } from '../lib/content'
import type { FilmItem } from '../lib/types'

export default function Films() {
  const [playing, setPlaying] = useState<FilmItem | null>(null)
  const items = filmsData.items

  return (
    <section className="px-5 pb-6 pt-28 md:px-8 md:pt-36">
      <div className="mx-auto max-w-[1180px]">
        <SectionHead
          kicker="Films"
          title="影像"
          description="一些会动的雾。本地视频直接播，大文件走外部链接。"
        />

        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-8">
          {items.map((item, index) => (
            <div key={item.id} className="mb-6 break-inside-avoid lg:mb-10">
              <PaperCard tape={index % 2 ? 'right' : 'left'}>
                <div className="p-3.5">
                  {item.cover && (
                    <button
                      type="button"
                      onClick={() => setPlaying(item)}
                      className="group relative block w-full overflow-hidden bg-[#e6e4da]"
                      aria-label={`播放：${item.title}`}
                    >
                      <img
                        src={imageUrl(item.cover)}
                        alt={item.alt ?? item.title}
                        loading="lazy"
                        className="block w-full transition-transform duration-[1100ms] group-hover:scale-[1.04]"
                      />
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 bg-[#1d2a22]/50 text-white backdrop-blur-sm">
                          ▶
                        </span>
                      </span>
                    </button>
                  )}
                  <div className="px-1.5 pb-1 pt-3.5">
                    <h3 className="font-serif text-[16.5px] tracking-[.05em] text-ink">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-1.5 text-[12.5px] leading-[1.9] tracking-[.09em] text-ink-faint">
                        {item.description}
                      </p>
                    )}
                    <p className="mt-1 text-[11px] tracking-[.18em] text-gold">
                      {(item.category ?? '').toUpperCase()} {item.date ?? ''}
                    </p>
                  </div>
                </div>
              </PaperCard>
            </div>
          ))}
        </div>

        {items.length === 0 && (
          <p className="mt-10 text-[13px] leading-[2] tracking-[.14em] text-ink/50">
            还没有影像。把作品写进 `src/data/films.json` 就会出现在这里。
          </p>
        )}
      </div>

      {playing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12201a]/92 p-4 backdrop-blur-md"
          onClick={() => setPlaying(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[960px]" onClick={(e) => e.stopPropagation()}>
            {playing.src && (
              <video
                src={assetUrl(playing.src)}
                poster={playing.cover ? imageUrl(playing.cover) : undefined}
                controls
                autoPlay
                playsInline
                className="max-h-[76vh] w-full bg-black"
              />
            )}
            {!playing.src && playing.externalUrl && (
              <a
                href={playing.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="block border border-gold/40 bg-white/90 p-10 text-center text-[13px] tracking-[.18em] text-ink"
              >
                这个视频托管在外部，点此打开 ↗
              </a>
            )}
            <p className="mt-4 text-center text-[12px] tracking-[.16em] text-[#FAFDF7]/70">
              {playing.title}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
