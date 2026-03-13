import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { Button } from '@/components/ui/button';
import { Boxes, Play, Cpu, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Twin() {
  const [simulating, setSimulating] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSimulate = () => {
    setSimulating(true);
    setResult(null);
    setTimeout(() => {
      setSimulating(false);
      setResult({
        wasteReductionPercent: 42.5,
        co2Saved: 8500,
        routesOptimized: 142,
        outcome: "Optimization sequence found high-efficiency redistribution pattern mitigating predicted shortage."
      });
    }, 2500);
  };

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <Boxes className="text-accent w-8 h-8" />
          Digital Twin Simulation
        </h1>
        <p className="text-muted-foreground">Model scenarios and stress-test the food network in a sandboxed environment.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground px-1">Active Scenarios</h2>
          {['Supply Chain Disruption (Asia)', 'Extreme Demand Spike (Holiday)', 'Category 4 Hurricane Response'].map((s, i) => (
            <div key={i} className={`p-4 rounded-xl border cursor-pointer transition-all ${i === 0 ? 'bg-primary/10 border-primary/30' : 'bg-secondary/30 border-white/5 hover:border-white/20'}`}>
              <div className="font-medium text-foreground mb-1">{s}</div>
              <div className="text-xs text-muted-foreground">Load synthetic historical parameters and run neural optimization.</div>
            </div>
          ))}
          <Button onClick={handleSimulate} disabled={simulating} className="w-full mt-4" variant="accent">
            {simulating ? <span className="animate-pulse flex items-center gap-2"><Cpu className="w-4 h-4 animate-spin"/> Processing Matrix...</span> : <span className="flex items-center gap-2"><Play className="w-4 h-4"/> Run Simulation</span>}
          </Button>
        </div>

        <div className="lg:col-span-2">
          <GlassCard className="h-full min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
            {!simulating && !result && (
              <div className="text-center opacity-50">
                <Boxes className="w-16 h-16 mx-auto mb-4" />
                <p>Select a scenario and initiate simulation.</p>
              </div>
            )}
            
            {simulating && (
              <div className="text-center relative z-10">
                <div className="w-32 h-32 rounded-full border-4 border-accent/20 border-t-accent animate-spin mx-auto mb-6" />
                <h3 className="font-display text-xl text-accent font-bold mb-2 tracking-widest uppercase animate-pulse">Running Neural Net</h3>
                <p className="text-sm text-muted-foreground font-mono">Calculating node permutations... [14,242 seq/s]</p>
              </div>
            )}

            {result && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full h-full text-left p-2 z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent text-sm font-medium mb-6 border border-accent/30">
                  <Activity className="w-4 h-4" /> Simulation Complete
                </div>
                
                <h3 className="text-2xl font-display font-bold mb-2">Optimization Sequence Delta</h3>
                <p className="text-muted-foreground mb-8">{result.outcome}</p>
                
                <div className="grid grid-cols-3 gap-6">
                  <div className="p-6 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-3xl font-bold text-primary mb-1">+{result.wasteReductionPercent}%</div>
                    <div className="text-sm text-muted-foreground">Waste Reduction</div>
                  </div>
                  <div className="p-6 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-3xl font-bold text-accent mb-1">{result.co2Saved}t</div>
                    <div className="text-sm text-muted-foreground">CO2 Emissons Avoided</div>
                  </div>
                  <div className="p-6 rounded-xl bg-black/40 border border-white/10">
                    <div className="text-3xl font-bold text-foreground mb-1">{result.routesOptimized}</div>
                    <div className="text-sm text-muted-foreground">Routes Auto-corrected</div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Matrix Background Effect */}
            <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
          </GlassCard>
        </div>
      </div>
    </AppLayout>
  );
}
