import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-body font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-brand-primary text-brand-dark border border-brand-primary rounded-lg hover:rounded-full shadow-sm hover:bg-brand-primary/90",
        destructive:
          "bg-red-500 text-white border border-red-500 rounded-lg hover:rounded-full shadow-sm hover:bg-red-600",
        outline:
          "border border-brand-secondary/20 bg-transparent text-brand-dark rounded-lg hover:bg-brand-primary hover:text-brand-dark hover:rounded-full shadow-sm",
        secondary:
          "bg-transparent text-brand-dark border border-transparent rounded-lg hover:bg-brand-primary/10 hover:text-brand-primary hover:rounded-full",
        "secondary-light":
          "bg-transparent text-brand-white border border-transparent rounded-lg hover:bg-brand-primary hover:text-brand-dark hover:rounded-full",
        ghost: "bg-transparent text-brand-dark hover:bg-brand-primary/10 rounded-lg hover:rounded-full",
        link: "text-brand-primary underline-offset-4 hover:underline font-body",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }
