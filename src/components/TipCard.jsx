import { Link } from 'react-router-dom'
import CopyButton from './CopyButton'
import TipActions from './TipActions'
import { useTipState } from '../hooks/useTipState'
import { APP_BY_ID, LEVELS, LEVEL_STYLE, sourceUrl } from '../lib/links'

export default function TipCard({ tip }) {
  const app = APP_BY_ID[tip.app]
  const { isKnown } = useTipState()

  return (
    <article
      className={
        'flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 ' +
        (isKnown(tip.id) ? 'opacity-60' : '')
      }
    >
      <div className="flex items-center gap-2 text-xs font-semibold">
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

      <h3 className="mt-3 text-lg font-semibold leading-snug">
        <Link to={`/meo/${tip.id}`} className="hover:underline">
          {tip.title}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tip.summary}</p>

      {tip.shortcut && (
        <div className="mt-3 rounded-lg bg-slate-100 px-3 py-2 text-sm dark:bg-slate-800">
          <span className="font-semibold">Windows:</span>{' '}
          <kbd className="font-mono">{tip.shortcut.win}</kbd>
          {tip.shortcut.mac && (
            <>
              <br />
              <span className="font-semibold">Mac:</span>{' '}
              <kbd className="font-mono">{tip.shortcut.mac}</kbd>
            </>
          )}
        </div>
      )}

      {tip.formula && (
        <div className="mt-3">
          <pre className="overflow-x-auto rounded-lg bg-slate-900 px-3 py-2 text-sm text-emerald-300">
            <code>{tip.formula}</code>
          </pre>
          <CopyButton text={tip.formula} label="Sao chép công thức" className="mt-2" />
        </div>
      )}

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-medium text-slate-700 dark:text-slate-200">
          Xem các bước ({tip.steps.length})
        </summary>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-slate-600 dark:text-slate-400">
          {tip.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </details>

      <div className="mt-4 flex flex-wrap gap-1.5">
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

      <div className="mt-4">
        <TipActions id={tip.id} />
      </div>

      <div className="mt-4 flex items-center justify-between text-sm font-medium">
        <Link to={`/meo/${tip.id}`} className="text-slate-700 underline underline-offset-2 dark:text-slate-200">
          Mở trang riêng
        </Link>
        <a
          href={sourceUrl(tip.q)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-excel underline underline-offset-2"
        >
          Nguồn chính thức ↗
        </a>
      </div>
    </article>
  )
}