import { useMemo, useState } from 'react'
import { SHORTCUT_GROUPS } from '../data/shortcuts'
import { normalize } from '../lib/search'

// Đoán hệ điều hành để chọn sẵn tab Windows hoặc Mac
function detectOS() {
  try {
    return /Mac|iPhone|iPad/.test(navigator.userAgent) ? 'mac' : 'win'
  } catch {
    return 'win'
  }
}

export default function ShortcutsPage() {
  const [os, setOs] = useState(detectOS)
  const [group, setGroup] = useState('')
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean)
    return SHORTCUT_GROUPS.filter((g) => !group || g.id === group)
      .map((g) => ({
        ...g,
        items: g.items.filter((it) => {
          if (words.length === 0) return true
          const text = normalize(`${it.desc} ${it.win ?? ''} ${it.mac ?? ''}`)
          return words.every((w) => text.includes(w))
        }),
      }))
      .filter((g) => g.items.length > 0)
  }, [group, query])

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-extrabold tracking-tight">Bảng phím tắt Office</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Phím tắt hay dùng cho từng ứng dụng. Dấu "—" nghĩa là chưa có thông tin chắc chắn cho
        hệ điều hành đó.
      </p>

      {/* Bộ điều khiển: ẩn khi in */}
      <div className="mt-6 space-y-4 print:hidden">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-slate-300 p-1 dark:border-slate-700">
            {[
              ['win', 'Windows'],
              ['mac', 'Mac'],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setOs(key)}
                className={
                  'rounded-md px-4 py-1.5 text-sm font-medium ' +
                  (os === key
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800')
                }
              >
                {label}
              </button>
            ))}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm phím tắt, ví dụ: in dam, loc..."
            aria-label="Tìm phím tắt"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-excel focus:ring-2 focus:ring-excel/30 dark:border-slate-700 dark:bg-slate-900"
          />

          <button
            onClick={() => window.print()}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            🖨 In bảng
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <Pill active={group === ''} onClick={() => setGroup('')}>Tất cả</Pill>
          {SHORTCUT_GROUPS.map((g) => (
            <Pill key={g.id} active={group === g.id} onClick={() => setGroup(group === g.id ? '' : g.id)}>
              {g.name.split(' (')[0]}
            </Pill>
          ))}
        </div>
      </div>

      <p className="mt-4 hidden text-sm font-semibold print:block">
        Hệ điều hành: {os === 'win' ? 'Windows' : 'Mac'}
      </p>

      {groups.length === 0 && (
        <p className="mt-10 text-center text-slate-500 dark:text-slate-400">
          Không tìm thấy phím tắt phù hợp.
        </p>
      )}

      <div className="mt-6 space-y-8">
        {groups.map((g) => (
          <section key={g.id} className="break-inside-avoid">
            <h2 className="mb-2 flex items-center gap-2 text-lg font-bold">
              <span
                className="inline-block h-3 w-3 rounded-full"
                style={{ backgroundColor: g.color ? `var(--color-${g.color})` : '#64748b' }}
              />
              {g.name}
            </h2>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              {g.items.map((it, i) => (
                <div
                  key={it.desc}
                  className={
                    'flex items-center justify-between gap-4 px-4 py-2.5 text-sm ' +
                    (i > 0 ? 'border-t border-slate-100 dark:border-slate-800' : '')
                  }
                >
                  <span>{it.desc}</span>
                  <Keys combo={it[os]} />
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}

// Tách "Ctrl + Shift + M" thành từng phím riêng
function Keys({ combo }) {
  if (!combo) return <span className="text-slate-400">—</span>
  return (
    <span className="flex flex-wrap justify-end gap-1">
      {combo.split(' + ').map((k, i) => (
        <kbd
          key={i}
          className="rounded-md border border-slate-300 bg-slate-100 px-2 py-0.5 font-mono text-xs shadow-sm dark:border-slate-600 dark:bg-slate-800"
        >
          {k}
        </kbd>
      ))}
    </span>
  )
}

function Pill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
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