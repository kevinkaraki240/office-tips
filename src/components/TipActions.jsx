import { useTipState } from '../hooks/useTipState'

export default function TipActions({ id }) {
  const { isFav, isKnown, toggleFav, toggleKnown } = useTipState()
  const fav = isFav(id)
  const known = isKnown(id)

  return (
    <div className="flex flex-wrap gap-2 text-sm">
      <button
        onClick={() => toggleFav(id)}
        aria-pressed={fav}
        className={
          'rounded-lg border px-3 py-1.5 font-medium transition ' +
          (fav
            ? 'border-amber-400 bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
            : 'border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800')
        }
      >
        {fav ? '★ Đã lưu' : '☆ Lưu'}
      </button>

      <button
        onClick={() => toggleKnown(id)}
        aria-pressed={known}
        className={
          'rounded-lg border px-3 py-1.5 font-medium transition ' +
          (known
            ? 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
            : 'border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800')
        }
      >
        {known ? '✓ Đã biết' : 'Đánh dấu đã biết'}
      </button>
    </div>
  )
}