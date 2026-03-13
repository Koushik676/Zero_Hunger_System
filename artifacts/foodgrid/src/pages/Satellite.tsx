import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { useGetSatelliteRegions, useGetSatelliteAlerts } from '@workspace/api-client-react';
import { Satellite as SatelliteIcon, Droplets, ThermometerSun, LeafyGreen, AlertTriangle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export default function Satellite() {
  const { data: regions, isLoading } = useGetSatelliteRegions();
  const { data: alerts } = useGetSatelliteAlerts();

  const mockRegions = [
    { id: '1', name: 'Midwest Grain Belt', country: 'USA', cropHealth: 85, droughtRisk: 20, floodRisk: 10, cropType: 'Corn', status: 'healthy' },
    { id: '2', name: 'Nile Valley Basin', country: 'Egypt', cropHealth: 45, droughtRisk: 78, floodRisk: 5, cropType: 'Wheat', status: 'critical' },
    { id: '3', name: 'Mato Grosso', country: 'Brazil', cropHealth: 72, droughtRisk: 40, floodRisk: 30, cropType: 'Soybeans', status: 'at_risk' },
  ];

  const data = regions || mockRegions;

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <SatelliteIcon className="text-primary w-8 h-8" />
          Orbital Crop Monitor
        </h1>
        <p className="text-muted-foreground">Predictive analysis from multispectral satellite imagery.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {data.map((region: any, i: number) => (
          <GlassCard key={region.id} delay={i * 0.1} glowColor={region.status === 'critical' ? 'destructive' : region.status === 'healthy' ? 'accent' : 'warning'}>
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-display font-bold text-lg">{region.name}</h3>
                <p className="text-sm text-muted-foreground">{region.country} • {region.cropType}</p>
              </div>
              <Badge variant={region.status === 'critical' ? 'destructive' : region.status === 'healthy' ? 'default' : 'secondary'}>
                {region.status.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="flex items-center gap-1"><LeafyGreen className="w-3 h-3 text-accent" /> Crop Health</span>
                  <span>{region.cropHealth}%</span>
                </div>
                <Progress value={region.cropHealth} className="h-1.5 bg-white/10" indicatorClassName="bg-accent" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="flex items-center gap-1"><ThermometerSun className="w-3 h-3 text-warning" /> Drought Risk</span>
                  <span>{region.droughtRisk}%</span>
                </div>
                <Progress value={region.droughtRisk} className="h-1.5 bg-white/10" indicatorClassName={region.droughtRisk > 70 ? "bg-destructive" : "bg-warning"} />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="flex items-center gap-1"><Droplets className="w-3 h-3 text-primary" /> Flood Risk</span>
                  <span>{region.floodRisk}%</span>
                </div>
                <Progress value={region.floodRisk} className="h-1.5 bg-white/10" indicatorClassName="bg-primary" />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <h2 className="text-xl font-display font-semibold mb-4">AI Predictive Alerts</h2>
      <div className="space-y-3">
        {(alerts || [
          { id: '1', regionName: 'Nile Valley Basin', alertType: 'drought', prediction: 'Severe yield reduction expected within 4 weeks due to prolonged heat anomaly.', probability: 88, severity: 'critical', timeframeWeeks: 4 }
        ]).map((alert: any) => (
          <div key={alert.id} className="p-4 rounded-xl glass-panel border-l-4 border-l-destructive flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-destructive shrink-0 mt-1" />
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">{alert.regionName} — {alert.alertType.toUpperCase()} RISK</h4>
              <p className="text-sm text-muted-foreground mt-1">{alert.prediction}</p>
              <div className="flex gap-4 mt-3 text-xs">
                <span className="bg-destructive/20 text-destructive px-2 py-1 rounded-md font-medium">Probability: {alert.probability}%</span>
                <span className="bg-white/5 px-2 py-1 rounded-md text-muted-foreground">Impact Window: {alert.timeframeWeeks} Weeks</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  );
}
