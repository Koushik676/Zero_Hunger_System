import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { ShieldAlert, Server, Activity, Users } from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';

export default function Admin() {
  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <ShieldAlert className="text-foreground w-8 h-8" />
          System Administration
        </h1>
        <p className="text-muted-foreground">Top-level control of all AI modules and platform health.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="System Uptime" value="99.99%" icon={Activity} color="accent" />
        <StatCard title="Active AI Nodes" value="1,402" icon={Server} color="primary" />
        <StatCard title="Registered Entities" value="8,941" icon={Users} color="foreground" />
      </div>

      <GlassCard>
        <h3 className="font-semibold mb-4 text-lg">Module Health Matrix</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['Dashboard', 'Satellite AI', 'Hunger Predictor', 'Traffic Engine', 'Marketplace', 'Passports', 'Digital Twin', 'Negotiator'].map(mod => (
            <div key={mod} className="p-3 bg-black/20 rounded-lg border border-white/5 flex items-center justify-between">
              <span className="text-sm font-medium">{mod}</span>
              <span className="w-2 h-2 rounded-full bg-accent shadow-[0_0_5px_hsl(var(--accent))]"></span>
            </div>
          ))}
        </div>
      </GlassCard>
    </AppLayout>
  );
}
