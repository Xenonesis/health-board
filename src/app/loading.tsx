import { BrandLogo } from '@/components/ui/brand-logo'

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center mx-auto animate-pulse">
          <BrandLogo size="lg" priority alt="Loading MediserveIndia" />
        </div>
        <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Loading MediserveIndia...
        </div>
      </div>
    </div>
  )
}
