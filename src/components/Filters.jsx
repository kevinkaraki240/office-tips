import { APPS } from '../data/apps'
import { LEVELS } from '../lib/links'

export default function Filters({
  query, setQuery,
  app, setApp,
  level, setLevel,
  tag, setTag,
  favOnly, setFavOnly, favCount,
  hideKnown, setHideKnown,
  count, onReset,
}) {
  const hasFilter = query || app || level || tag || favOnly || hideKnown

  return (
    <div className="space-y-4">
      {/* Ô tìm kiếm */}
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Tìm mẹo, ví dụ: muc luc, xlookup, phim tat..."
        aria-label="Tìm mẹo"
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base shadow-sm outline-none focus:border-excel focus:ring-2 focus:ring-excel/30 dark:border-slate-700 dark:bg-slate-900"
      />

      {/* Lọc theo ứng dụng */}
      <div className="flex flex-wrap gap-2">
        <Pill active={app === ''} onClick={() => setApp('')}>Tất cả</Pill>
        {APPS.map((a) => (
          <Pill key={a.id} active={app === a.id} onClick={() => setApp(app === a.id ? '' : a.id)}>
            {a.name}
          </Pill>
        ))}
      </div>

      {/* Mức độ, yêu thích, đã biết, số kết quả */}
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          aria-label="Lọc theo mức độ"
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="">Mọi mức độ</option>
          {Object.entries(LEVELS).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>

        <Pill active={favOnly} onClick={() => setFavOnly(!favOnly)}>
          ★ Yêu thích ({favCount})
        </Pill>
        <Pill active={hideKnown} onClick={() => setHideKnown(!hideKnown)}>
          Ẩn mẹo đã biết
        </Pill>

        {tag && (
          <button
            onClick={() => setTag('')}
            className="rounded-full bg-slate-200 px-3 py-1 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700"
          >
            Thẻ: #{tag} ✕
          </button>
        )}

        <span className="text-slate-500 dark:text-slate-400">{count} mẹo</span>

        {hasFilter && (
          <button onClick={onReset} className="text-excel underline underline-offset-2">
            Xóa bộ lọc
          </button>
        )}
      </div>
    </div>
  )
}

function Pill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={
        'rounded-full border px-4 py-1.5 text-sm font-medium transition ' +
        (active
          ? 'border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900'
          : 'border-slate-300 bg-white hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800')
      }
    >
      {children}
    </button>
  )
}