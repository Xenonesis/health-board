import Link from 'next/link'
import { Heart, ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-sky-50/50 to-white dark:from-slate-950 dark:to-slate-900 px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center mx-auto mb-6 shadow-medical">
          <Heart className="h-12 w-12 text-white fill-white" />
        </div>
        <div className="text-6xl font-bold text-sky-500 mb-2">404</div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Page Not Found</h1>
        <p className="text-slate-600 dark:text-slate-300 mb-8 text-balance">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let us help you find the right treatment.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold shadow-medical transition-all"
        >
          <ArrowRight className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  )
}
