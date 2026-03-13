import React from 'react';
import { Link, useLocation } from 'wouter';
import { 
  LayoutDashboard, Satellite, Thermometer, ShoppingCart, 
  ScanLine, Map, Store, Boxes, AlertTriangle, CloudRain, 
  Warehouse, Handshake, ShieldAlert
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Global Dashboard', icon: LayoutDashboard },
  { href: '/satellite', label: 'Satellite Monitor', icon: Satellite },
  { href: '/hunger', label: 'Hunger Prediction', icon: Thermometer },
  { href: '/traffic', label: 'Traffic Control', icon: Map },
  { href: '/marketplace', label: 'Surplus Market', icon: ShoppingCart },
  { href: '/passport', label: 'Food Passports', icon: ScanLine },
  { href: '/kiosks', label: 'Smart Kiosks', icon: Store },
  { href: '/twin', label: 'Digital Twin', icon: Boxes },
  { href: '/disaster', label: 'Disaster Response', icon: AlertTriangle },
  { href: '/climate', label: 'Climate Impact', icon: CloudRain },
  { href: '/hubs', label: 'Food Hubs', icon: Warehouse },
  { href: '/negotiation', label: 'AI Negotiation', icon: Handshake },
  { href: '/admin', label: 'Admin Panel', icon: ShieldAlert },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 h-screen fixed left-0 top-0 border-r border-white/10 bg-background/80 backdrop-blur-xl flex flex-col z-50">
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/50 shadow-[0_0_15px_hsl(var(--primary)/0.3)]">
          <img src={`${import.meta.env.BASE_URL}images/logo.png`} alt="Logo" className="w-6 h-6 object-contain" />
        </div>
        <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          FoodGrid AI
        </span>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1 scrollbar-hide">
        <div className="text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider px-2">Modules</div>
        {NAV_ITEMS.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href} className="block relative">
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors relative z-10",
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                )}
              >
                <item.icon className={cn("w-4 h-4", isActive && "drop-shadow-[0_0_8px_hsl(var(--primary)/0.8)]")} />
                {item.label}
              </motion.div>
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-primary/10 border border-primary/20 rounded-xl z-0"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </div>
      
      <div className="p-4 border-t border-white/5">
        <div className="bg-secondary/50 rounded-xl p-4 border border-white/5">
          <div className="text-xs text-muted-foreground mb-1">System Status</div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse-slow shadow-[0_0_8px_hsl(var(--accent))]"></div>
            <span className="text-sm font-medium text-accent">Optimal</span>
          </div>
        </div>
      </div>
    </div>
  );
}
