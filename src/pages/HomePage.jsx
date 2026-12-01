import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Filters from '../components/Filters'
import TipCard from '../components/TipCard'
import { APPS } from '../data/apps'
import { TIPS } from '../data/tips'
import { filterTips } from '../lib/search'

export default function HomePage() {
  const [params, setParams] = useSearchParams()

  const query = params.get('q') ?? ''
  const app = params.get('app') ?? ''
  const level = params.get('level') ?? ''
  const tag = params.get('tag') ?? ''

  // Ghi một mục lọc lên địa chỉ web (rỗng = xóa mục đó)
  function update(key, value) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true }
    )
  }

  const results = useMemo(
    () => filterTips(TIPS, { query, app, level, tag }),
    [query, app, level, tag]
  )

  function scrollToTips() {
    document.getElementById('tips')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main className="mx-auto max-w-6xl px-4">
      <section className="py-14 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Làm việc nhanh hơn với Office
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          Mẹo, phím tắt và công thức cho Word, Excel, PowerPoint, Outlook, Teams và OneNote,
          viết ngắn gọn bằng tiếng Việt.
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Chọn ứng dụng</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {APPS.map((a) => (
            <button
              key={a.id}
              onClick={() => {
                update('app', a.id)
                scrollToTips()
              }}
              className="group rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold text-white"
                style={{ backgroundColor: `var(--color-${a.color})` }}
              >
                {a.icon}
              </div>
              <h3 className="mt-3 text-lg font-semibold">{a.name}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{a.desc}</p>
              <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {TIPS.filter((t) => t.app === a.id).length} mẹo
              </p>
            </button>
          ))}
        </div>
      </section>

      <section id="tips" className="mt-14 scroll-mt-20">
        <h2 className="mb-4 text-xl font-bold">Tất cả mẹo</h2>

        <Filters
          query={query} setQuery={(v) => update('q', v)}
          app={app} setApp={(v) => update('app', v)}
          level={level} setLevel={(v) => update('level', v)}
          tag={tag} setTag={(v) => update('tag', v)}
          count={results.length}
          onReset={() => setParams({}, { replace: true })}
        />

        {results.length > 0 ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((tip) => (
              <TipCard key={tip.id} tip={tip} />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 py-16 text-center text-slate-500 dark:border-slate-700 dark:text-slate-400">
            <p className="text-lg font-medium">Không tìm thấy mẹo phù hợp</p>
            <button
              onClick={() => setParams({}, { replace: true })}
              className="mt-3 text-excel underline underline-offset-2"
            >
              Xóa bộ lọc và thử lại
            </button>
          </div>
        )}
      </section>
    </main>
  )
}