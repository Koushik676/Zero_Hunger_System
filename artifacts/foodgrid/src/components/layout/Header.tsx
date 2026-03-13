import React, { useState } from 'react';
import { Bell, Search, UserCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ROLES = ['Admin', 'Vendor', 'NGO Manager', 'Consumer'];

export function Header() {
  const [role, setRole] = useState(ROLES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="h-20 border-b border-white/10 bg-background/50 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-8">
      <div className="flex items-center gap-4 w-96">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search network data..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full shadow-[0_0_8px_hsl(var(--destructive))] animate-pulse"></span>
        </button>

        <div className="h-8 w-px bg-white/10"></div>

        <div className="relative">
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 p-1.5 pr-3 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
          >
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
              <UserCircle className="w-5 h-5 text-primary" />
            </div>
            <div className="text-left">
              <div className="text-xs font-medium text-foreground">{role}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Access Level</div>
            </div>
            <ChevronDown className="w-4 h-4 text-muted-foreground ml-2" />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-48 glass-panel rounded-xl border border-white/10 overflow-hidden"
              >
                {ROLES.map((r) => (
                  <button
                    key={r}
                    onClick={() => { setRole(r); setDropdownOpen(false); }}
                    className={`w-full text-left px-4 py-3 text-sm hover:bg-white/5 transition-colors ${role === r ? 'text-primary bg-primary/5' : 'text-muted-foreground'}`}
                  >
                    {r}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
