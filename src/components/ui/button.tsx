import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-smooth ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hero-gradient text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:brightness-110",
        destructive: "bg-destructive text-white hover:bg-destructive/90 shadow-lg hover:shadow-xl",
        outline: "border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-white hover:border-primary shadow-sm hover:shadow-md",
        secondary: "bg-secondary text-foreground hover:bg-secondary/90 shadow-md hover:shadow-lg font-semibold hover:brightness-95",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "accent-gradient text-white shadow-xl elegant-shadow hover:-translate-y-1 hover:shadow-2xl font-bold hover:brightness-110",
        floating: "bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/25 hover:border-white/30 shadow-lg hover:shadow-xl"
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-9 rounded-lg px-4 text-xs",
        lg: "h-14 rounded-xl px-8 text-base",
        hero: "h-16 rounded-2xl px-10 text-lg",
        icon: "h-12 w-12 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
