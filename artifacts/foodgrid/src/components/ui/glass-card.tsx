import * as React from "react"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  glowColor?: "primary" | "accent" | "destructive" | "warning" | "none";
  animated?: boolean;
  delay?: number;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, glowColor = "none", animated = false, delay = 0, children, ...props }, ref) => {
    
    const glowClasses = {
      primary: "hover:shadow-[0_0_20px_hsl(var(--primary)/0.15)] hover:border-primary/30",
      accent: "hover:shadow-[0_0_20px_hsl(var(--accent)/0.15)] hover:border-accent/30",
      destructive: "hover:shadow-[0_0_20px_hsl(var(--destructive)/0.15)] hover:border-destructive/30",
      warning: "hover:shadow-[0_0_20px_hsl(var(--warning)/0.15)] hover:border-warning/30",
      none: ""
    }

    const Comp = animated ? motion.div : "div";
    const animProps = animated ? {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, delay, ease: "easeOut" }
    } : {};

    return (
      <Comp
        ref={ref}
        className={cn(
          "glass-card rounded-2xl p-6 overflow-hidden relative group",
          glowClasses[glowColor],
          className
        )}
        {...animProps}
        {...props}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        <div className="relative z-10">
          {children}
        </div>
      </Comp>
    )
  }
)
GlassCard.displayName = "GlassCard"
