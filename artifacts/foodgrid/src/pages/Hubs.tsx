import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { Warehouse, MapPin, Package, AlertCircle, CheckCircle2, Zap } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useGetFoodHubs } from '@workspace/api-client-react';

const statusConfig: Record<string, { label: string; icon: React.ReactNode; color: string }> = {
  operational: { label: 'Operational', icon: <CheckCircle2 className="w-4 h-4" />, color: 'text-primary' },
  at_capacity: { label: 'At Capacity', icon: <AlertCircle className="w-4 h-4" />, color: 'text-amber-400' },
  emergency_mode: { label: 'Emergency Mode', icon: <Zap className="w-4 h-4" />, color: 'text-destructive' },
  maintenance: { label: 'Maintenance', icon: <AlertCircle className="w-4 h-4" />, color: 'text-muted-foreground' },
};

export default function Hubs() {
  const { data: hubs, isLoading } = useGetFoodHubs();

  const mockHubs = [
    { id: '1', name: 'Amsterdam Global Hub', city: 'Amsterdam', country: 'Netherlands', storageCapacity: 50000, currentStock: 42000, status: 'operational', managedBy: 'WFP Europe', redistributionRoutes: 12, emergencySupplyDays: 45 },
    { id: '2', name: 'Dubai Middle East Reserve', city: 'Dubai', country: 'UAE', storageCapacity: 75000, currentStock: 68000, status: 'at_capacity', managedBy: 'UNHCR Gulf', redistributionRoutes: 18, emergencySupplyDays: 60 },
    { id: '3', name: 'Nairobi Africa Hub', city: 'Nairobi', country: 'Kenya', storageCapacity: 35000, currentStock: 18000, status: 'operational', managedBy: 'WFP East Africa', redistributionRoutes: 22, emergencySupplyDays: 28 },
    { id: '4', name: 'Addis Ababa Response Hub', city: 'Addis Ababa', country: 'Ethiopia', storageCapacity: 30000, currentStock: 5800, status: 'emergency_mode', managedBy: 'African Union Relief', redistributionRoutes: 14, emergencySupplyDays: 8 },
    { id: '5', name: 'Singapore Asia Pacific', city: 'Singapore', country: 'Singapore', storageCapacity: 60000, currentStock: 51000, status: 'operational', managedBy: 'FAO Asia Pacific', redistributionRoutes: 15, emergencySupplyDays: 52 },
    { id: '6', name: 'New York Emergency Reserve', city: 'New York', country: 'United States', storageCapacity: 55000, currentStock: 12000, status: 'emergency_mode', managedBy: 'FEMA Food Division', redistributionRoutes: 8, emergencySupplyDays: 14 },
  ];

  const data = hubs || mockHubs;

  return (
    <AppLayout>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
            <Warehouse className="text-primary w-8 h-8" />
            Urban Micro Food Hubs
          </h1>
          <p className="text-muted-foreground">Decentralized storage tracking, redistribution control, and emergency supply management.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <GlassCard key={i} delay={i * 0.1} glowColor="primary">
              <div className="animate-pulse space-y-3">
                <div className="h-4 bg-white/10 rounded w-3/4" />
                <div className="h-3 bg-white/10 rounded w-1/2" />
                <div className="h-2 bg-white/10 rounded w-full mt-4" />
              </div>
            </GlassCard>
          ))
        ) : (
          data.map((hub: any, i: number) => {
            const percent = (hub.currentStock / hub.storageCapacity) * 100;
            const statusInfo = statusConfig[hub.status] || statusConfig.operational;
            const glowColor = hub.status === 'emergency_mode' ? 'danger' : percent > 90 ? 'warning' : 'primary';

            return (
              <GlassCard key={hub.id} delay={i * 0.1} glowColor={glowColor as any}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-display font-bold text-lg">{hub.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5" /> {hub.city}, {hub.country}
                    </p>
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full border ${statusInfo.color} border-current bg-current/10`}>
                    {statusInfo.icon}
                    {statusInfo.label}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Storage Utilization</span>
                    <span className="font-bold">{percent.toFixed(1)}%</span>
                  </div>
                  <Progress
                    value={percent}
                    className="h-2 bg-white/10"
                    indicatorClassName={percent > 90 ? "bg-amber-400" : hub.status === 'emergency_mode' ? "bg-destructive" : "bg-primary"}
                  />
                  <div className="text-xs text-muted-foreground mt-1 text-right">
                    {hub.currentStock.toLocaleString()} / {hub.storageCapacity.toLocaleString()} Tons
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10">
                  <div className="text-center">
                    <p className="text-xl font-bold text-primary">{hub.redistributionRoutes}</p>
                    <p className="text-xs text-muted-foreground">Active Routes</p>
                  </div>
                  <div className="text-center">
                    <p className={`text-xl font-bold ${hub.emergencySupplyDays < 15 ? 'text-destructive' : 'text-accent'}`}>{hub.emergencySupplyDays}</p>
                    <p className="text-xs text-muted-foreground">Emergency Days</p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-white/5">
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <Package className="w-3.5 h-3.5" />
                    Managed by {hub.managedBy}
                  </p>
                </div>
              </GlassCard>
            );
          })
        )}
      </div>
    </AppLayout>
  );
}
