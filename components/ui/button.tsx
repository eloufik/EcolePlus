import * as React from "react";
import { cn } from "./cn";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    const base = "btn " + (variant === "primary" ? "btn-primary" : "btn-ghost");
    return <button ref={ref} className={cn(base, className)} {...props} />;
  }
);
Button.displayName = "Button";