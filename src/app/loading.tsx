export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-4">
        <div className="h-12 w-12 rounded-[4px] bg-[#080808] dark:bg-white text-white dark:text-[#080808] flex items-center justify-center mx-auto font-bold text-lg animate-pulse">
          M
        </div>
        <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
          Loading MediserveIndia...
        </div>
      </div>
    </div>
  )
}
