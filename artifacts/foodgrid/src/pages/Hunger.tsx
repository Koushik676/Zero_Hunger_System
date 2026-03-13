import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { useGetGlobalHungerRisk, useGetHungerPredictions } from '@workspace/api-client-react';
import { Thermometer, Users, ShieldAlert } from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';

export default function Hunger() {
  const { data: globalRisk } = useGetGlobalHungerRisk();
  const { data: predictions } = useGetHungerPredictions();

  const mockGlobal = { totalAtRisk: 142.5, highRiskRegions: 12, mediumRiskRegions: 45, trendDirection: 'improving' };
  const risk = globalRisk || mockGlobal;

  const mockPreds = [
    { id: '1', region: 'Horn of Africa', riskLevel: 'high', riskScore: 92, affectedPopulation: 14000000, foodSupplyLevel: 12, prediction: 'Supply exhaustion in 12 days without intervention.' },
    { id: '2', region: 'Central America Dry Corridor', riskLevel: 'medium', riskScore: 65, affectedPopulation: 4500000, foodSupplyLevel: 45, prediction: 'Gradual depletion tracking with historical drought patterns.' }
  ];
  const preds = predictions || mockPreds;

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Thermometer className="text-warning w-8 h-8" />
          AI Hunger Prediction Engine
        </h1>
        <p className="text-muted-foreground">Deep learning models analyzing population density vs caloric supply velocity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard title="Populations at Risk" value={`${risk.totalAtRisk}M`} icon={Users} color="destructive" />
        <StatCard title="High Risk Zones" value={risk.highRiskRegions} icon={ShieldAlert} color="destructive" />
        <StatCard title="Medium Risk Zones" value={risk.mediumRiskRegions} icon={ShieldAlert} color="warning" />
        <GlassCard className="flex flex-col justify-center items-center text-center">
          <p className="text-sm text-muted-foreground mb-2">Global Trend</p>
          <div className="text-2xl font-bold text-accent capitalize">{risk.trendDirection}</div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {preds.map((p: any, i: number) => (
          <GlassCard key={p.id} delay={i * 0.1} glowColor={p.riskLevel === 'high' ? 'destructive' : 'warning'}>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-xl font-display font-bold text-foreground">{p.region}</h3>
                <p className="text-sm text-muted-foreground mt-1">Affected: {(p.affectedPopulation/1000000).toFixed(1)}M people</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
                p.riskLevel === 'high' ? 'bg-destructive/10 border-destructive text-destructive' : 'bg-warning/10 border-warning text-warning'
              }`}>
                {p.riskScore}/100 RISK
              </div>
            </div>
            
            <div className="bg-black/30 rounded-xl p-4 mb-4 border border-white/5">
              <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">AI Prognosis</div>
              <p className="text-sm leading-relaxed">{p.prediction}</p>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-4">
              <div className="text-sm">
                <span className="text-muted-foreground">Local Reserves: </span>
                <span className={`font-bold ${p.foodSupplyLevel < 15 ? 'text-destructive' : 'text-warning'}`}>{p.foodSupplyLevel} Days</span>
              </div>
              <button className="text-xs font-medium text-primary hover:text-primary/80 transition-colors">
                View Intervention Plan &rarr;
              </button>
            </div>
          </GlassCard>
        ))}
      </div>
    </AppLayout>
  );
}
