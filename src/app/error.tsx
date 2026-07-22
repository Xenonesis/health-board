'use client'

import { useEffect } from 'react'
import { Heart, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-sky-50/50 to-white dark:from-slate-950 dark:to-slate-900 px-4">
      <div className="max-w-md mx-auto text-center">
        <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-rose-500 to-rose-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
          <Heart className="h-12 w-12 text-white fill-white" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Something Went Wrong</h1>
        <p className="text-slate-600 dark:text-slate-300 mb-8 text-balance">
          We encountered an unexpected error. Our team has been notified.
          Please try again or contact our support team.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={reset}
            className="bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white font-semibold"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
          <Button
            variant="outline"
            onClick={() => window.location.href = '/'}
            className="border-slate-200 dark:border-slate-700"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  )
}
