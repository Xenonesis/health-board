import { CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface QuoteSuccessProps {
  onClose: () => void
}

export function QuoteSuccess({ onClose }: QuoteSuccessProps) {
  return (
    <div className="text-center py-6 sm:py-8 space-y-4">
      <div className="mx-auto h-16 w-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
        <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
      </div>
      <div>
        <h3 className="text-xl font-bold text-foreground">Request Received!</h3>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-sm mx-auto leading-relaxed">
          Thank you for reaching out. Our surgical advisory panel will review your request and contact you within 24 hours with itemized hospital quotes.
        </p>
      </div>
      <div className="pt-2">
        <Button
          onClick={onClose}
          className="px-8 h-10 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs transition-all shadow-sm cursor-pointer"
        >
          Done
        </Button>
      </div>
    </div>
  )
}
