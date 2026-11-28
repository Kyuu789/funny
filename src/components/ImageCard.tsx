import { motion } from 'framer-motion'
import PaperCard from './PaperCard'
import { imageFallbackUrl, imageThumbUrl } from '../lib/content'
import type { GalleryItem } from '../lib/types'

interface Props {
  item: GalleryItem
  index: number
  onOpen: (index: number) => void
}

export default function ImageCard({ item, index, onOpen }: Props) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(index)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
      className="mb-6 block w-full break-inside-avoid cursor-zoom-in text-left lg:mb-10"
      aria-label={`查看图片：${item.title}`}
    >
      <PaperCard tape={index % 3 === 0 ? 'left' : index % 3 === 1 ? 'right' : 'center'}>
        <div className="p-3.5">
          <div className="overflow-hidden bg-[#e6e4da]">
            <img
              src={imageThumbUrl(item.files[0])}
              alt={item.alt}
              onError={(event) => {
                const img = event.currentTarget
                if (!img.dataset.fallback) {
                  img.dataset.fallback = '1'
                  img.src = imageFallbackUrl(item.files[0])
                }
              }}
              loading="lazy"
              decoding="async"
              className="block w-full transition-transform duration-[1100ms] ease-[cubic-bezier(.2,.8,.2,1)] hover:scale-[1.04]"
            />
          </div>
          <div className="px-1.5 pb-1 pt-3.5">
            <h3 className="font-serif text-[16.5px] tracking-[.05em] text-ink">
              {item.title}
            </h3>
            <p className="mt-1.5 text-[12.5px] leading-[1.9] tracking-[.09em] text-ink-faint">
              {item.description}
            </p>
            <p className="mt-1 text-[11px] tracking-[.18em] text-gold">
              {item.date}
              {item.files.length > 1 ? ` · ${item.files.length} 张` : ''}
            </p>
          </div>
        </div>
      </PaperCard>
    </motion.button>
  )
}
