import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { Store, MapPin, Battery, BatteryWarning } from 'lucide-react';

export default function Kiosks() {
  // Mock data to ensure beautiful UI regardless of API completion
  const kiosks = [
    { id: '1', name: 'Downtown Hub Alpha', address: '4th & King St', status: 'active', availableMeals: 124, lastRestocked: '2 hrs ago' },
    { id: '2', name: 'Westside Station', address: 'Market Blvd', status: 'low_stock', availableMeals: 12, lastRestocked: '8 hrs ago' },
    { id: '3', name: 'University Campus', address: 'Science Arch', status: 'active', availableMeals: 85, lastRestocked: '4 hrs ago' }
  ];

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Store className="text-primary w-8 h-8" />
          Smart Kiosk Network
        </h1>
        <p className="text-muted-foreground">Automated low-cost surplus meal distribution points.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kiosks.map((k, i) => (
          <GlassCard key={k.id} delay={i * 0.1} glowColor={k.status === 'active' ? 'primary' : 'warning'}>
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 bg-white/5 rounded-xl">
                <Store className="w-6 h-6 text-foreground" />
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${k.status === 'active' ? 'bg-primary/20 text-primary' : 'bg-warning/20 text-warning'}`}>
                {k.status === 'active' ? 'ONLINE' : 'LOW STOCK'}
              </span>
            </div>
            
            <h3 className="font-display font-bold text-xl mb-1">{k.name}</h3>
            <p className="text-sm text-muted-foreground flex items-center gap-1.5 mb-6">
              <MapPin className="w-4 h-4" /> {k.address}
            </p>

            <div className="bg-black/30 rounded-xl p-4 flex items-center justify-between border border-white/5">
              <div>
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Inventory</div>
                <div className="text-2xl font-bold flex items-center gap-2">
                  {k.availableMeals} <span className="text-sm font-normal text-muted-foreground">meals</span>
                </div>
              </div>
              {k.status === 'active' ? <Battery className="w-8 h-8 text-accent opacity-50" /> : <BatteryWarning className="w-8 h-8 text-warning animate-pulse" />}
            </div>
          </GlassCard>
        ))}
      </div>
    </AppLayout>
  );
}
