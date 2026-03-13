import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { AlertTriangle, RadioTower, ShieldAlert, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Disaster() {
  return (
    <AppLayout>
      <div className="w-full bg-destructive/10 border border-destructive/30 rounded-xl p-4 mb-8 flex items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-destructive animate-pulse" />
        <div className="p-2 bg-destructive/20 rounded-full">
          <RadioTower className="w-6 h-6 text-destructive" />
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-destructive">Emergency Broadcast Network Active</h3>
          <p className="text-sm text-destructive/80">Monitoring 2 high-severity planetary events. Automated redistribution overrides enabled.</p>
        </div>
        <Button variant="destructive" size="sm">Acknowledge</Button>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <AlertTriangle className="text-destructive w-8 h-8" />
          Disaster Response
        </h1>
        <p className="text-muted-foreground">Immediate logistical pivoting for crisis zones.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        <GlassCard glowColor="destructive" className="border-l-4 border-l-destructive pl-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-destructive/20 text-destructive tracking-widest">Category 4 Flood</span>
                <span className="text-sm text-muted-foreground">South Asian Basin</span>
              </div>
              <h2 className="text-2xl font-display font-bold">Monsoon Supply Chain Severance</h2>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Affected Population</div>
              <div className="text-xl font-bold text-foreground">2.4 Million</div>
            </div>
          </div>

          <div className="bg-black/30 rounded-xl p-5 border border-white/5">
            <h4 className="text-sm font-semibold mb-4 text-foreground flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-warning" /> Emergency Routing Protocol Active
            </h4>
            
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm p-3 rounded-lg bg-white/5 border border-white/5">
                <div className="flex items-center gap-4">
                  <span className="font-medium">Hub Delta (Safe Zone)</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <span className="font-medium text-destructive">Relief Camp Alpha</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-accent font-medium">850t Rations</span>
                  <span className="text-muted-foreground bg-black/50 px-2 py-1 rounded">Airdrop ETA: 2h</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>
    </AppLayout>
  );
}
