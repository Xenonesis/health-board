import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface QuoteSuccessProps {
  onClose: () => void
}

export function QuoteSuccess({ onClose }: QuoteSuccessProps) {
  return (
    <div className="text-center py-8">
      <div className="mx-auto h-16 w-16 rounded-full bg-emerald-100 dark:bg-emerald-950/30 flex items-center justify-center mb-4">
        <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Request Received!</h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 mb-6">
        Thank you for reaching out. Our medical advisory team will contact you within 24 hours
        with expert opinions and cost estimates.
      </p>
      <Button onClick={onClose} className="bg-gradient-to-r from-sky-500 to-sky-600 text-white">
        Done
      </Button>
    </div>
  )
}
