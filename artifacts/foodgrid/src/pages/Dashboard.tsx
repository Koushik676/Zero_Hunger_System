import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { StatCard } from '@/components/ui/stat-card';
import { GlassCard } from '@/components/ui/glass-card';
import { WorldMap } from '@/components/map/WorldMap';
import { useGetDashboardStats, useGetMapData, useGetDashboardAlerts } from '@workspace/api-client-react';
import { Activity, AlertOctagon, TrendingDown, TrendingUp, Truck, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';

function timeAgo(ts: string): string {
  const diff = (Date.now() - new Date(ts).getTime()) / 1000;
  if (diff < 60) return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: mapData, isLoading: mapLoading } = useGetMapData();
  const { data: alerts, isLoading: alertsLoading } = useGetDashboardAlerts();

  // Mock data fallback if API fails
  const mockStats = {
    totalFoodSurplus: 14500,
    totalFoodShortage: 8200,
    activeRoutes: 124,
    wasteReduction: 34.2,
    carbonEmissions: 1250,
    disasterAlerts: 3
  };

  const currentStats = stats || mockStats;

  return (
    <AppLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-display font-bold mb-2">Global Command Center</h1>
          <p className="text-muted-foreground">Real-time oversight of planetary food logistics.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Export Report</Button>
          <Button size="sm">Activate Emergency Mode</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard 
          title="Global Surplus (Tons)" 
          value={(currentStats.totalFoodSurplus).toLocaleString()} 
          icon={TrendingUp} 
          color="accent"
          trend={{ value: 12, isPositive: true }}
          delay={0.1}
        />
        <StatCard 
          title="Critical Shortage (Tons)" 
          value={(currentStats.totalFoodShortage).toLocaleString()} 
          icon={TrendingDown} 
          color="destructive"
          trend={{ value: 5, isPositive: false }}
          delay={0.2}
        />
        <StatCard 
          title="Active Autonomous Routes" 
          value={currentStats.activeRoutes} 
          icon={Truck} 
          color="primary"
          delay={0.3}
        />
        <StatCard 
          title="Waste Reduction Impact" 
          value={`${currentStats.wasteReduction}%`} 
          icon={Leaf} 
          color="accent"
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col">
          <GlassCard className="flex-1 flex flex-col p-0 overflow-hidden" delay={0.5}>
            <div className="p-6 pb-4 flex justify-between items-center bg-secondary/50 border-b border-white/5">
              <h3 className="font-display font-semibold flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Live Supply Network
              </h3>
              <div className="flex items-center gap-4 text-xs">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent"></span> Surplus</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-destructive"></span> Shortage</span>
              </div>
            </div>
            <div className="flex-1 bg-black/20">
              <WorldMap 
                markers={[
                  { id: '1', lat: 40.7, lng: -74.0, type: 'surplus' },
                  { id: '2', lat: 34.0, lng: -118.2, type: 'surplus' },
                  { id: '3', lat: 51.5, lng: -0.1, type: 'shortage' },
                  { id: '4', lat: 35.6, lng: 139.6, type: 'hub' },
                  { id: '5', lat: -1.2, lng: 36.8, type: 'disaster' }
                ]}
                lines={[
                  { id: 'l1', fromLat: 40.7, fromLng: -74.0, toLat: 51.5, toLng: -0.1, status: 'active' }
                ]}
              />
            </div>
          </GlassCard>
        </div>

        <div className="flex flex-col gap-6">
          <GlassCard glowColor="destructive" delay={0.6} className="flex-1">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2 text-destructive">
              <AlertOctagon className="w-5 h-5" />
              Critical Alerts
            </h3>
            <div className="space-y-3">
              {(alerts || [
                { id: '1', title: 'Severe Drought Warning', region: 'Sub-Saharan Africa', severity: 'critical', timestamp: '2 mins ago' },
                { id: '2', title: 'Route Delayed', region: 'Atlantic Corridor', severity: 'warning', timestamp: '15 mins ago' }
              ]).map((alert: any) => (
                <div key={alert.id} className="p-3 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium text-sm">{alert.title}</span>
                    <span className="text-[10px] text-muted-foreground">{typeof alert.timestamp === 'string' && alert.timestamp.includes('T') ? timeAgo(alert.timestamp) : alert.timestamp}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">{alert.region}</div>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-full mt-4 text-xs h-8">View All Alerts</Button>
          </GlassCard>
        </div>
      </div>
    </AppLayout>
  );
}
