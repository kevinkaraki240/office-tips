import { APPS } from '../data/apps'
import { LEVELS, sourceUrl } from '../lib/links'

const APP_BY_ID = Object.fromEntries(APPS.map((a) => [a.id, a]))

// Viết đủ chuỗi class để Tailwind nhận diện (không ghép chuỗi động)
const LEVEL_STYLE = {
  basic: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
  intermediate: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
  advanced: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300',
}

export default function TipCard({ tip, onTagClick }) {
  const app = APP_BY_ID[tip.app]

  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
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

      <h3 className="mt-3 text-lg font-semibold leading-snug">{tip.title}</h3>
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
        <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 px-3 py-2 text-sm text-emerald-300">
          <code>{tip.formula}</code>
        </pre>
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
          <button
            key={t}
            onClick={() => onTagClick(t)}
            className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            #{t}
          </button>
        ))}
      </div>

      <a
        href={sourceUrl(tip.q)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 text-sm font-medium text-excel underline underline-offset-2"
      >
        Xem nguồn chính thức ↗
      </a>
    </article>
  )
}