import type { ReactNode } from 'react'

type Tape = 'left' | 'right' | 'center'

interface Props {
  children: ReactNode
  tape?: Tape
  className?: string
  innerClassName?: string
}

const tapeClass: Record<Tape, string> = {
  left: 'tape tape-left',
  right: 'tape tape-right',
  center: 'tape tape-center',
}

export default function PaperCard({
  children,
  tape = 'left',
  className = '',
  innerClassName = '',
}: Props) {
  return (
    <div className={`relative ${className}`}>
      <span className={tapeClass[tape]} aria-hidden="true" />
      <div className="paper">
        <div className={`relative z-[1] ${innerClassName}`}>{children}</div>
      </div>
    </div>
  )
}
