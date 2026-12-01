import BackupPanel from './BackupPanel'

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 px-4 py-8 text-center text-sm text-slate-500 print:hidden dark:border-slate-800 dark:text-slate-400">
      <BackupPanel />
      <p className="mt-8">
        Dự án cá nhân để học tập. Nội dung do tác giả tự viết, có kèm liên kết đến tài liệu
        chính thức.
      </p>
      <p className="mt-1">
        Trang này không liên kết với Microsoft. Word, Excel, PowerPoint, Outlook, Teams,
        OneNote là nhãn hiệu của Microsoft.
      </p>
    </footer>
  )
}