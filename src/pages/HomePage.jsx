import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Filters from '../components/Filters'
import TipCard from '../components/TipCard'
import { APPS } from '../data/apps'
import { TIPS } from '../data/tips'
import { useTipState } from '../hooks/useTipState'
import { tipOfTheDay } from '../lib/daily'
import { filterTips } from '../lib/search'

export default function HomePage() {
  const [params, setParams] = useSearchParams()
  const { favorites, known } = useTipState()

  const query = params.get('q') ?? ''
  const app = params.get('app') ?? ''
  const level = params.get('level') ?? ''
  const tag = params.get('tag') ?? ''
  const favOnly = params.get('fav') === '1'
  const hideKnown = params.get('hide') === '1'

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
    () =>
      filterTips(TIPS, { query, app, level, tag }).filter(
        (t) =>
          (!favOnly || favorites.includes(t.id)) &&
          (!hideKnown || !known.includes(t.id))
      ),
    [query, app, level, tag, favOnly, hideKnown, favorites, known]
  )

  const daily = tipOfTheDay(TIPS)
  const knownCount = TIPS.filter((t) => known.includes(t.id)).length
  const percent = Math.round((knownCount / TIPS.length) * 100)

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

      {/* Mẹo hôm nay */}
      <section className="mb-10 rounded-2xl border border-excel/30 bg-excel/5 p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-excel">Mẹo hôm nay</p>
        <h2 className="mt-1 text-xl font-bold">
          <Link to={`/meo/${daily.id}`} className="hover:underline">
            {daily.title}
          </Link>
        </h2>
        <p className="mt-1 text-slate-600 dark:text-slate-300">{daily.summary}</p>
        <Link
          to={`/meo/${daily.id}`}
          className="mt-3 inline-block text-sm font-medium text-excel underline underline-offset-2"
        >
          Xem chi tiết →
        </Link>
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
        <section className="mt-10 rounded-2xl border border-rose-300/50 bg-rose-50 p-5 dark:border-rose-900 dark:bg-rose-950/40">
            <h2 className="text-lg font-bold">Đang gặp sự cố?</h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Mất file chưa lưu, Excel báo lỗi, Outlook kẹt thư, Teams mất tiếng: xem các cách tự xử lý trước khi gọi IT.
            </p>
            <Link
            to={`/?tag=${encodeURIComponent('sự cố')}#tips`}
            onClick={() => setTimeout(scrollToTips, 50)}
            className="mt-3 inline-block rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
            >
            Xem các mẹo xử lý sự cố →
            </Link>
        </section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-xl font-bold">Tất cả mẹo</h2>
          <div className="w-full max-w-xs text-sm">
            <p className="mb-1 text-slate-500 dark:text-slate-400">
              Đã biết {knownCount}/{TIPS.length} mẹo ({percent}%)
            </p>
            <div
              className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Tiến độ đã biết"
            >
              <div className="h-full bg-excel transition-all" style={{ width: `${percent}%` }} />
            </div>
          </div>
        </div>

        <Filters
          query={query} setQuery={(v) => update('q', v)}
          app={app} setApp={(v) => update('app', v)}
          level={level} setLevel={(v) => update('level', v)}
          tag={tag} setTag={(v) => update('tag', v)}
          favOnly={favOnly} setFavOnly={(v) => update('fav', v ? '1' : '')}
          favCount={favorites.length}
          hideKnown={hideKnown} setHideKnown={(v) => update('hide', v ? '1' : '')}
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
            <p className="text-lg font-medium">
              {favOnly && favorites.length === 0
                ? 'Bạn chưa lưu mẹo nào. Bấm "☆ Lưu" trên thẻ mẹo để thêm vào đây.'
                : 'Không tìm thấy mẹo phù hợp'}
            </p>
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