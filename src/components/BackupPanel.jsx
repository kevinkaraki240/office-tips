import { useRef, useState } from 'react'
import { exportData, importData } from '../hooks/useTipState'

export default function BackupPanel() {
  const fileRef = useRef(null)
  const [msg, setMsg] = useState('')

  function download() {
    const blob = new Blob([exportData()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'meo-office-sao-luu.json'
    a.click()
    URL.revokeObjectURL(url)
    setMsg('Đã tải file sao lưu.')
  }

  async function restore(e) {
    const file = e.target.files?.[0]
    e.target.value = '' // cho phép chọn lại cùng một file
    if (!file) return
    if (file.size > 1_000_000) {
      setMsg('File quá lớn, không phải file sao lưu của trang này.')
      return
    }
    try {
      importData(await file.text())
      setMsg('Đã khôi phục dữ liệu.')
    } catch {
      setMsg('File không hợp lệ. Hãy chọn file sao lưu do trang này tạo ra.')
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <p className="font-medium text-slate-700 dark:text-slate-200">Dữ liệu của bạn</p>
      <p className="mt-1">
        Mẹo đã lưu và đã biết được giữ trong trình duyệt này. Tải bản sao lưu để chuyển sang máy khác.
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        <button
          onClick={download}
          className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          Tải bản sao lưu
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="rounded-lg border border-slate-300 px-3 py-1.5 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
        >
          Khôi phục từ file
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          onChange={restore}
          className="hidden"
        />
      </div>
      {msg && (
        <p className="mt-2 text-slate-700 dark:text-slate-200" role="status">
          {msg}
        </p>
      )}
    </div>
  )
}