interface Props {
  kicker: string
  title: string
  description?: string
  center?: boolean
}

export default function SectionHead({ kicker, title, description, center }: Props) {
  return (
    <div className={center ? 'mx-auto max-w-[720px] text-center' : 'max-w-[720px]'}>
      <div className={`mb-4 flex items-center gap-3 text-[11px] uppercase tracking-[.42em] text-gold ${center ? 'justify-center' : ''}`}>
        {!center && <span className="h-px w-[34px] bg-gold/40" />}
        {kicker}
      </div>
      <h2 className="font-serif text-[26px] leading-[1.4] tracking-[.06em] text-[#25312B] md:text-[34px]">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-[14px] leading-[1.9] tracking-[.05em] text-ink/65 md:text-[14.5px]">
          {description}
        </p>
      )}
    </div>
  )
}
