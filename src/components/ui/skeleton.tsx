import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "bg-muted/80 dark:bg-muted/60 skeleton-shimmer rounded-[6px]",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
