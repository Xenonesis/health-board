import { Heart } from 'lucide-react'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
      <div className="text-center animate-pulse">
        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-sky-500 to-sky-600 flex items-center justify-center mx-auto mb-4 shadow-medical">
          <Heart className="h-8 w-8 text-white fill-white" />
        </div>
        <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded mx-auto mb-2" />
        <div className="h-3 w-32 bg-slate-100 dark:bg-slate-800 rounded mx-auto" />
      </div>
    </div>
  )
}
