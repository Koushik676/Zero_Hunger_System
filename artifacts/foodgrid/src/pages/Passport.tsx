import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { useGetFoodPassports } from '@workspace/api-client-react';
import { ScanLine, QrCode, Leaf, Truck, CheckCircle2 } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export default function Passport() {
  const { data: passports } = useGetFoodPassports();
  const [selectedId, setSelectedId] = useState<string | null>('1');

  const mockPassports = [
    { id: '1', foodName: 'Premium Hass Avocados', originFarm: 'Sunlight Orchards', farmCountry: 'Mexico', harvestDate: '2023-10-24', transportRoute: 'MX-US-Route-A', freshnessScore: 92, carbonFootprint: 2.4, sustainabilityScore: 88, qrCode: 'foodgrid://passport/1' },
    { id: '2', foodName: 'Organic Quinoa', originFarm: 'Plains Organic', farmCountry: 'Canada', harvestDate: '2023-09-15', transportRoute: 'CA-Local', freshnessScore: 99, carbonFootprint: 0.8, sustainabilityScore: 95, qrCode: 'foodgrid://passport/2' }
  ];

  const items = passports || mockPassports;
  const activeItem = items.find(i => i.id === selectedId) || items[0];

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <ScanLine className="text-primary w-8 h-8" />
          Digital Food Passports
        </h1>
        <p className="text-muted-foreground">Immutable traceability from farm to fork via distributed ledger.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <GlassCard className="p-4 bg-primary/5 border-primary/20">
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wider text-muted-foreground flex items-center gap-2">
              <QrCode className="w-4 h-4" /> Scanner Ready
            </h3>
            <div className="aspect-square bg-black/40 rounded-xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center text-muted-foreground hover:border-primary/50 transition-colors cursor-pointer group">
              <ScanLine className="w-12 h-12 mb-3 group-hover:text-primary transition-colors" />
              <span className="text-sm font-medium">Click to Scan Code</span>
            </div>
          </GlassCard>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Recent Scans</div>
            {items.map((item: any) => (
              <button 
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`w-full text-left p-3 rounded-xl border transition-all ${selectedId === item.id ? 'bg-white/10 border-white/20 shadow-md' : 'bg-transparent border-transparent hover:bg-white/5'}`}
              >
                <div className="font-medium text-sm text-foreground">{item.foodName}</div>
                <div className="text-xs text-muted-foreground">{item.originFarm}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          {activeItem && (
            <GlassCard glowColor="primary" className="h-full flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <ShieldCheckIcon className="w-64 h-64 text-primary" />
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-accent/10 text-accent text-xs font-medium border border-accent/20 mb-3">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Authenticated Origin
                    </div>
                    <h2 className="text-4xl font-display font-bold text-foreground">{activeItem.foodName}</h2>
                    <p className="text-lg text-muted-foreground mt-1">Batch ID: #{activeItem.id.padStart(8, '0')}</p>
                  </div>
                  <div className="p-3 bg-white/10 rounded-xl backdrop-blur-md border border-white/20">
                    <QRCodeSVG value={activeItem.qrCode} size={100} bgColor="transparent" fgColor="#ffffff" />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                  <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1">Origin</div>
                    <div className="font-semibold">{activeItem.farmCountry}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1">Harvested</div>
                    <div className="font-semibold">{activeItem.harvestDate}</div>
                  </div>
                  <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1">Freshness</div>
                    <div className="font-semibold text-accent">{activeItem.freshnessScore}/100</div>
                  </div>
                  <div className="p-4 rounded-xl bg-black/20 border border-white/5">
                    <div className="text-xs text-muted-foreground mb-1">CO2 Impact</div>
                    <div className="font-semibold text-primary">{activeItem.carbonFootprint} kg</div>
                  </div>
                </div>

                <div className="space-y-6 border-l-2 border-white/10 pl-6 ml-2 relative">
                  <div className="absolute top-0 bottom-0 left-[-1px] w-0.5 bg-gradient-to-b from-primary via-accent to-transparent" />
                  
                  <div className="relative">
                    <div className="absolute -left-[31px] w-4 h-4 rounded-full bg-background border-2 border-primary" />
                    <h4 className="font-semibold flex items-center gap-2"><Leaf className="w-4 h-4 text-primary" /> Harvest & Quality Check</h4>
                    <p className="text-sm text-muted-foreground mt-1">Certified at {activeItem.originFarm}. Soil and pesticide levels verified against global standards.</p>
                  </div>
                  
                  <div className="relative">
                    <div className="absolute -left-[31px] w-4 h-4 rounded-full bg-background border-2 border-accent" />
                    <h4 className="font-semibold flex items-center gap-2"><Truck className="w-4 h-4 text-accent" /> Logistics Routing</h4>
                    <p className="text-sm text-muted-foreground mt-1">Transported via {activeItem.transportRoute}. Temperature maintained at optimal levels throughout journey.</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </AppLayout>
  );
}

const ShieldCheckIcon = (props: any) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
    <path d="m9 12 2 2 4-4" />
  </svg>
)
