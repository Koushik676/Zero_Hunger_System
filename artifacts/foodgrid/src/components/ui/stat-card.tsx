import React from "react";
import { GlassCard } from "./glass-card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color?: "primary" | "accent" | "destructive" | "warning";
  delay?: number;
}

export function StatCard({ title, value, subtitle, icon: Icon, trend, color = "primary", delay = 0 }: StatCardProps) {
  const colorClasses = {
    primary: "text-primary",
    accent: "text-accent",
    destructive: "text-destructive",
    warning: "text-warning"
  };

  return (
    <GlassCard animated delay={delay} glowColor={color} className="flex flex-col justify-between">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className={cn("text-3xl font-display font-bold mt-1 tracking-tight", colorClasses[color])}>
            {value}
          </h3>
        </div>
        <div className={cn("p-3 rounded-xl bg-white/5 border border-white/10", colorClasses[color])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      {(subtitle || trend) && (
        <div className="flex items-center text-sm mt-auto pt-4 border-t border-white/5">
          {trend && (
            <span className={cn("font-medium mr-2", trend.isPositive ? "text-accent" : "text-destructive")}>
              {trend.isPositive ? "+" : "-"}{Math.abs(trend.value)}%
            </span>
          )}
          <span className="text-muted-foreground">{subtitle}</span>
        </div>
      )}
    </GlassCard>
  );
}
