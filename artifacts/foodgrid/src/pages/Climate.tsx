import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { GlassCard } from '@/components/ui/glass-card';
import { CloudRain, Leaf } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Climate() {
  const areaData = [
    { month: 'Jan', emissions: 4000, saved: 2400 },
    { month: 'Feb', emissions: 3000, saved: 2800 },
    { month: 'Mar', emissions: 2000, saved: 3200 },
    { month: 'Apr', emissions: 2780, saved: 3908 },
    { month: 'May', emissions: 1890, saved: 4800 },
    { month: 'Jun', emissions: 1500, saved: 5200 },
  ];

  const pieData = [
    { name: 'Transport', value: 400 },
    { name: 'Production', value: 300 },
    { name: 'Waste Decay', value: 150 },
  ];
  const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--warning))'];

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <CloudRain className="text-primary w-8 h-8" />
          Climate Impact Tracker
        </h1>
        <p className="text-muted-foreground">Quantifying ecological footprint and carbon avoidance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <GlassCard className="col-span-1 lg:col-span-2">
          <h3 className="font-semibold mb-6">Network CO2 Footprint Trend</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSaved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.5)" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{fontSize: 12}} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--secondary))', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="saved" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorSaved)" name="CO2 Avoided" />
                <Area type="monotone" dataKey="emissions" stroke="hsl(var(--destructive))" fillOpacity={1} fill="url(#colorEmissions)" name="Actual Emissions" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col items-center justify-center">
          <h3 className="font-semibold mb-2 self-start w-full">Emissions Source</h3>
          <div className="h-[200px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--secondary))', borderColor: 'rgba(255,255,255,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none flex-col">
              <Leaf className="w-6 h-6 text-accent mb-1" />
              <span className="text-xl font-bold">850t</span>
            </div>
          </div>
          <div className="w-full space-y-2 mt-4">
            {pieData.map((d, i) => (
              <div key={d.name} className="flex justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  {d.name}
                </span>
                <span className="font-medium">{d.value}t</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppLayout>
  );
}
