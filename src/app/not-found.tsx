import Link from 'next/link'
import { ArrowRight, Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
      <div className="max-w-md mx-auto text-center space-y-6">
        <div className="h-16 w-16 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center mx-auto shadow-layered">
          <Compass className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Error 404
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            Page Not Found
          </h1>
          <p className="text-sm text-muted-foreground max-w-sm mx-auto leading-relaxed">
            The page you are looking for does not exist or has been moved. Let us guide you back to certified medical care.
          </p>
        </div>

        <div className="pt-2 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#080808] dark:bg-white hover:bg-[#222222] dark:hover:bg-[#eaeaea] text-white dark:text-[#080808] text-xs font-medium transition-colors shadow-sm"
          >
            <span>Back to Main Site</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/medical-inquiry"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] bg-background hover:bg-accent text-foreground border border-[#d8d8d8] dark:border-[#262626] text-xs font-medium transition-colors"
          >
            <span>Free Opinion</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
