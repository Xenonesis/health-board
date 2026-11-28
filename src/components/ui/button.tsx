import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[6px] text-sm font-medium tracking-[-0.01em] transition-all duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer select-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs",
        brand:
          "bg-[#0891b2] text-white hover:bg-[#0e7490] shadow-xs",
        secondary:
          "bg-secondary text-secondary-foreground border border-border hover:bg-accent hover:text-foreground",
        outline:
          "border border-border bg-background hover:bg-accent hover:text-foreground",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90",
        ghost:
          "hover:bg-accent hover:text-foreground",
        link: "text-foreground underline-offset-4 hover:underline",
        "icon-circular":
          "rounded-full border border-border bg-background text-foreground hover:bg-accent p-0",
      },
      size: {
        default: "h-11 px-5 py-2.5",
        sm: "h-9 px-3.5 py-1.5 text-xs rounded-[6px]",
        lg: "h-12 px-7 py-3 text-base rounded-[6px]",
        icon: "size-11 rounded-[6px]",
        "icon-circle": "size-11 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
