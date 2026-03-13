import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { Handshake, Bot } from 'lucide-react';

export default function Negotiation() {
  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Handshake className="text-accent w-8 h-8" />
          AI Price Negotiation
        </h1>
        <p className="text-muted-foreground">Autonomous agents determining fair value for bulk surplus.</p>
      </div>

      <GlassCard className="max-w-4xl mx-auto border-accent/20">
        <div className="flex items-center justify-between p-4 bg-black/40 rounded-xl mb-8 border border-white/5">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/10 rounded-full"><Bot className="w-6 h-6 text-foreground" /></div>
            <div>
              <div className="font-semibold">Farmer AI Node</div>
              <div className="text-xs text-muted-foreground">Target: Maximize Yield Return</div>
            </div>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="text-xs text-primary mb-1 uppercase tracking-widest font-bold">Session Active</div>
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-primary to-transparent relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_hsl(var(--primary))] animate-pulse"></div>
            </div>
          </div>

          <div className="flex items-center gap-4 text-right">
            <div>
              <div className="font-semibold">Buyer AI Node</div>
              <div className="text-xs text-muted-foreground">Target: Minimize Procurement Cost</div>
            </div>
            <div className="p-3 bg-white/10 rounded-full"><Bot className="w-6 h-6 text-foreground" /></div>
          </div>
        </div>

        <div className="space-y-4 px-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground px-4">
            <span>Round 1: Initial Offers</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-white/5 p-3 rounded-lg border border-white/5 text-center font-mono text-lg">$145.00/t</div>
            <div className="text-xs text-muted-foreground w-16 text-center">GAP 45</div>
            <div className="flex-1 bg-white/5 p-3 rounded-lg border border-white/5 text-center font-mono text-lg">$100.00/t</div>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground px-4 mt-6">
            <span>Round 2: Convergence</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex-1 bg-white/5 p-3 rounded-lg border border-white/5 text-center font-mono text-lg">$132.50/t</div>
            <div className="text-xs text-muted-foreground w-16 text-center">GAP 17.5</div>
            <div className="flex-1 bg-white/5 p-3 rounded-lg border border-white/5 text-center font-mono text-lg">$115.00/t</div>
          </div>

          <div className="flex justify-center mt-10">
            <div className="bg-accent/10 border border-accent/30 text-accent px-8 py-4 rounded-2xl text-center shadow-[0_0_30px_hsl(var(--accent)/0.15)]">
              <div className="text-xs font-bold uppercase tracking-widest mb-1">Agreement Reached</div>
              <div className="text-4xl font-display font-bold font-mono">$124.75 / ton</div>
            </div>
          </div>
        </div>
      </GlassCard>
    </AppLayout>
  );
}
