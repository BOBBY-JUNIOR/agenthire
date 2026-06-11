import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex h-11 items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric/70 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-electric text-white shadow-glow hover:bg-blue-400 hover:shadow-[0_0_46px_rgba(59,130,246,0.36)]",
        secondary:
          "border border-white/[0.12] bg-white/[0.07] text-slate-100 hover:border-white/[0.24] hover:bg-white/[0.12]",
        ghost: "text-slate-200 hover:bg-white/[0.08]",
        success:
          "bg-verified text-slate-950 shadow-green-glow hover:bg-emerald-300",
        danger:
          "border border-withheld/[0.35] bg-withheld/[0.12] text-red-100 hover:bg-withheld/20"
      },
      size: {
        sm: "h-9 px-3 text-xs",
        md: "h-11 px-4 text-sm",
        lg: "h-12 px-5 text-base",
        icon: "h-10 w-10 p-0"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
