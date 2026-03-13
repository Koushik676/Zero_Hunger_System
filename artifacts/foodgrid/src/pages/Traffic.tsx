import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { useGetTrafficRoutes, useGetCitiesFoodStatus } from '@workspace/api-client-react';
import { Map, ArrowRightLeft, TrendingUp, TrendingDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

export default function Traffic() {
  const { data: routes } = useGetTrafficRoutes();
  const { data: cities } = useGetCitiesFoodStatus();

  const mockRoutes = [
    { id: '1', fromCity: 'Chicago', toCity: 'Boston', recommendedQuantity: 450, transportMode: 'air', estimatedTime: 4, priority: 'emergency', status: 'active' },
    { id: '2', fromCity: 'Paris', toCity: 'Berlin', recommendedQuantity: 120, transportMode: 'train', estimatedTime: 8, priority: 'medium', status: 'recommended' },
  ];
  const rts = routes || mockRoutes;

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Map className="text-primary w-8 h-8" />
          Autonomous Traffic Control
        </h1>
        <p className="text-muted-foreground">AI routing engine balancing continental supply and demand.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-display font-semibold mb-4 text-foreground">Recommended Redistributions</h2>
          <div className="space-y-4">
            {rts.map((route: any, i: number) => (
              <GlassCard key={route.id} delay={i * 0.1} className="p-5" glowColor={route.priority === 'emergency' ? 'destructive' : 'primary'}>
                <div className="flex justify-between items-center mb-4">
                  <Badge variant={route.status === 'active' ? 'default' : 'outline'} className={route.status === 'active' ? 'bg-primary text-primary-foreground' : ''}>
                    {route.status.toUpperCase()}
                  </Badge>
                  <span className={`text-xs font-bold uppercase ${route.priority === 'emergency' ? 'text-destructive animate-pulse' : 'text-muted-foreground'}`}>
                    {route.priority} Priority
                  </span>
                </div>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Surplus Node</div>
                    <div className="font-display font-bold text-lg">{route.fromCity}</div>
                  </div>
                  <div className="flex-1 flex flex-col items-center px-4 relative">
                    <div className="w-full h-px bg-white/20 mb-2 relative">
                      <motion.div 
                        className="absolute top-0 left-0 h-full bg-primary" 
                        initial={{ width: "0%" }} 
                        animate={{ width: "100%" }} 
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>
                    <div className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      {route.recommendedQuantity} Tons • {route.transportMode}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Deficit Node</div>
                    <div className="font-display font-bold text-lg">{route.toCity}</div>
                  </div>
                </div>

                <div className="flex justify-between text-sm border-t border-white/5 pt-3">
                  <span className="text-muted-foreground">ETA: {route.estimatedTime} Hours</span>
                  <button className="text-primary font-medium hover:underline">Authorize Route</button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-display font-semibold mb-4 text-foreground">City Network Status</h2>
          <GlassCard className="p-0 overflow-hidden">
            <table className="w-full text-sm text-left">
              <thead className="bg-secondary/50 text-muted-foreground">
                <tr>
                  <th className="px-6 py-4 font-medium">Metropolis</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Net Flow</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {(cities || [
                  { id: '1', city: 'Chicago', status: 'surplus', surplusTons: 840 },
                  { id: '2', city: 'Boston', status: 'critical', shortageTons: 620 },
                  { id: '3', city: 'London', status: 'balanced', surplusTons: 0 }
                ]).map((city: any) => (
                  <tr key={city.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 font-medium">{city.city}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium ${
                        city.status === 'surplus' ? 'bg-accent/10 text-accent' :
                        city.status === 'critical' ? 'bg-destructive/10 text-destructive' :
                        'bg-white/10 text-muted-foreground'
                      }`}>
                        {city.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {city.status === 'surplus' ? (
                        <span className="text-accent flex items-center justify-end gap-1"><TrendingUp className="w-4 h-4"/> +{city.surplusTons}t</span>
                      ) : city.status === 'critical' ? (
                        <span className="text-destructive flex items-center justify-end gap-1"><TrendingDown className="w-4 h-4"/> -{city.shortageTons}t</span>
                      ) : (
                        <span className="text-muted-foreground">Stable</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassCard>
        </div>
      </div>
    </AppLayout>
  );
}
