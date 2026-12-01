import { useState } from 'react'

export default function CopyButton({ text, label = 'Sao chép', className = '' }) {
  const [done, setDone] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Trình duyệt chặn clipboard: hiện hộp để người dùng tự sao chép
      window.prompt('Sao chép nội dung dưới đây:', text)
      return
    }
    setDone(true)
    setTimeout(() => setDone(false), 1500)
  }

  return (
    <button
      onClick={copy}
      className={
        'rounded-md border border-slate-300 px-2.5 py-1 text-xs font-medium hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800 ' +
        className
      }
    >
      {done ? '✓ Đã chép' : label}
    </button>
  )
}