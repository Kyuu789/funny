import { site } from '../lib/content'

export default function Footer() {
  return (
    <footer className="px-6 pb-16 pt-24 text-center md:pb-14">
      <div className="mx-auto mb-8 h-px w-[60px] bg-gold/35" />
      {site.footer.map((line) => (
        <p
          key={line}
          className="text-[11px] leading-[2.2] tracking-[.22em] text-ink/40"
        >
          {line}
        </p>
      ))}
    </footer>
  )
}
