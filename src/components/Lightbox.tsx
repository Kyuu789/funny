import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect } from 'react'
import { imageFallbackUrl, imageUrl } from '../lib/content'
import type { GalleryItem } from '../lib/types'

interface Props {
  items: GalleryItem[]
  workIndex: number
  imgIndex: number
  onClose: () => void
  onStep: (delta: number) => void
}

export default function Lightbox({
  items,
  workIndex,
  imgIndex,
  onClose,
  onStep,
}: Props) {
  const open = workIndex >= 0
  const current: GalleryItem | undefined = open ? items[workIndex] : undefined
  const total = current?.files.length ?? 1

  const handleKey = useCallback(
    (event: KeyboardEvent) => {
      if (!open) return
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onStep(-1)
      if (event.key === 'ArrowRight') onStep(1)
    },
    [open, onClose, onStep],
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [handleKey])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12201a]/92 px-4 py-10 backdrop-blur-md md:px-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          <motion.figure
            key={`${current.id}-${imgIndex}`}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="flex max-h-full max-w-[1100px] flex-col items-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={imageUrl(current.files[imgIndex])}
              alt={current.alt}
              onError={(event) => {
                const img = event.currentTarget
                if (!img.dataset.fallback) {
                  img.dataset.fallback = '1'
                  img.src = imageFallbackUrl(current.files[imgIndex])
                }
              }}
              className="max-h-[72vh] max-w-full object-contain shadow-[0_30px_70px_rgba(0,0,0,.45)]"
            />
            <figcaption className="text-center text-[#FAFDF7]">
              <span className="block font-serif text-[17px] tracking-[.1em]">
                {current.title}
                {total > 1 && (
                  <span className="ml-2 font-sans text-[11px] tracking-[.2em] text-[#FAFDF7]/55">
                    {imgIndex + 1} / {total}
                  </span>
                )}
              </span>
              <span className="mt-1 block text-[12px] tracking-[.14em] text-[#FAFDF7]/65">
                {current.description} · {current.date}
              </span>
            </figcaption>
          </motion.figure>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭"
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center border border-gold/35 text-lg text-[#FAFDF7]/75 transition hover:bg-mint-200/15 hover:text-white md:right-8"
          >
            ✕
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onStep(-1)
            }}
            aria-label="上一张"
            className="absolute left-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-gold/30 text-[#FAFDF7]/70 transition hover:bg-mint-200/15 hover:text-white md:flex md:left-8"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onStep(1)
            }}
            aria-label="下一张"
            className="absolute right-4 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center border border-gold/30 text-[#FAFDF7]/70 transition hover:bg-mint-200/15 hover:text-white md:flex md:right-8"
          >
            ›
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
