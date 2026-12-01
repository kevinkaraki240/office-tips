import Header from './components/Header'
import Footer from './components/Footer'
import { APPS } from './data/apps'
import { TIPS } from './data/tips'

export default function App() {
  return (
    <>
      <Header />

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
            {APPS.map((app) => (
              <a
                key={app.id}
                href={`#${app.id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl text-xl font-bold text-white"
                  style={{ backgroundColor: `var(--color-${app.color})` }}
                >
                  {app.icon}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{app.name}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{app.desc}</p>
                <p className="mt-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {TIPS.filter((t) => t.app === app.id).length} mẹo
                </p>
              </a>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}