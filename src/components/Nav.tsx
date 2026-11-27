import { Link, useLocation } from 'react-router-dom'
import { filmsData, site } from '../lib/content'

export default function Nav() {
  const { pathname } = useLocation()

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/25 bg-[linear-gradient(180deg,rgba(250,253,246,.86),rgba(248,251,243,.6))] backdrop-blur-xl">
      <div className="mx-auto flex h-[64px] max-w-[1180px] items-center justify-between px-5 md:h-[70px] md:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-serif text-[16px] tracking-[.16em] text-ink transition-opacity hover:opacity-80 md:text-[19px] md:tracking-[.22em]"
        >
          <span className="hidden h-[7px] w-[7px] rounded-full bg-sage shadow-[0_0_10px_rgba(143,174,133,.55)] sm:block" />
          {site.name}
        </Link>

        <nav className="flex items-center gap-3 md:gap-9">
          {[
            ...site.nav.slice(0, 3),
            ...(filmsData.items.length
              ? [{ label: '影像', path: '/films' }]
              : []),
            ...site.nav.slice(3),
          ].map((item) => {
            const active = isActive(item.path)
            return (
              <Link
                key={item.path}
                to={item.path}
                className={[
                  'relative py-1.5 text-[11px] tracking-[.06em] transition-colors md:text-[13.5px] md:tracking-[.16em]',
                  active
                    ? 'text-ink after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:bg-gold/80'
                    : 'text-ink/60 hover:text-ink',
                ].join(' ')}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
