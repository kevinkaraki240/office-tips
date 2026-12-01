import { Link, NavLink } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const NAV = [
  { to: '/', label: 'Mẹo', end: true },
  { to: '/phim-tat', label: 'Phím tắt' },
  { to: '/cong-thuc', label: 'Công thức Excel' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur print:hidden dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3">
        <Link to="/" className="text-lg font-bold tracking-tight">
          Mẹo<span className="text-excel">Office</span>
        </Link>

        <nav className="order-last flex w-full gap-5 text-sm font-medium sm:order-none sm:w-auto">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                isActive
                  ? 'text-excel'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  )
}