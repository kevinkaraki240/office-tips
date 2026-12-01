import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import CopyButton from '../components/CopyButton'
import TipActions from '../components/TipActions'
import TipCard from '../components/TipCard'
import NotFound from './NotFound'
import { TIPS } from '../data/tips'
import { APP_BY_ID, LEVELS, LEVEL_STYLE, sourceUrl } from '../lib/links'

export default function TipPage() {
  const { id } = useParams()
  const tip = TIPS.find((t) => t.id === id)

  // Đổi tiêu đề tab trình duyệt theo mẹo đang xem
  useEffect(() => {
    document.title = tip ? `${tip.title} | Mẹo Office` : 'Không tìm thấy | Mẹo Office'
    return () => {
      document.title = 'Mẹo Office'
    }
  }, [tip])

  if (!tip) return <NotFound />

  const app = APP_BY_ID[tip.app]
  const related = TIPS.filter((t) => t.app === tip.app && t.id !== tip.id).slice(0, 3)

  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Link to="/" className="text-sm text-slate-500 hover:underline dark:text-slate-400">
        ← Tất cả mẹo
      </Link>

      <div className="mt-4 flex items-center gap-2 text-xs font-semibold">
        <span
          className="rounded-md px-2 py-1 text-white"
          style={{ backgroundColor: `var(--color-${app.color})` }}
        >
          {app.name}
        </span>
        <span className={'rounded-md px-2 py-1 ' + LEVEL_STYLE[tip.level]}>
          {LEVELS[tip.level]}
        </span>
      </div>

      <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight">{tip.title}</h1>
      <p className="mt-2 text-lg text-slate-600 dark:text-slate-300">{tip.summary}</p>

      <div className="mt-4">
        <TipActions id={tip.id} />
      </div>

      {tip.shortcut && (
        <section className="mt-6 rounded-xl bg-slate-100 p-4 dark:bg-slate-800">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Phím tắt
          </h2>
          <p className="mt-2">
            <span className="font-semibold">Windows:</span>{' '}
            <kbd className="font-mono">{tip.shortcut.win}</kbd>
          </p>
          {tip.shortcut.mac && (
            <p className="mt-1">
              <span className="font-semibold">Mac:</span>{' '}
              <kbd className="font-mono">{tip.shortcut.mac}</kbd>
            </p>
          )}
        </section>
      )}

      {tip.formula && (
        <section className="mt-6">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Công thức
          </h2>
          <pre className="overflow-x-auto rounded-xl bg-slate-900 p-4 text-emerald-300">
            <code>{tip.formula}</code>
          </pre>
          <CopyButton text={tip.formula} label="Sao chép công thức" className="mt-2" />
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-xl font-bold">Các bước thực hiện</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6 text-slate-700 dark:text-slate-300">
          {tip.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <CopyButton text={window.location.href} label="Sao chép link mẹo này" />
        <a
          href={sourceUrl(tip.q)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-excel underline underline-offset-2"
        >
          Xem nguồn chính thức ↗
        </a>
      </div>

      <div className="mt-6 flex flex-wrap gap-1.5">
        {tip.tags.map((t) => (
          <Link
            key={t}
            to={`/?tag=${encodeURIComponent(t)}`}
            className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            #{t}
          </Link>
        ))}
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl font-bold">Mẹo {app.name} khác</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((t) => (
              <TipCard key={t.id} tip={t} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}