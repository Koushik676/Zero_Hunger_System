import React from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { Globe2, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col justify-center">
      {/* Background Hero Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Smart City Network" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            System Online
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-display font-bold text-foreground leading-[1.1] tracking-tight mb-6">
            Global Circular <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-cyan-300 to-accent">
              Food Intelligence
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            Eradicate waste. Prevent hunger. Optimize logistics. 
            FoodGrid AI integrates satellite monitoring, digital twins, and autonomous routing to build a resilient, zero-waste global food network.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" asChild>
              <Link href="/dashboard">Access Command Center</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/twin">Run Simulations</Link>
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20"
        >
          {[
            { title: "Real-time Routing", icon: Globe2, desc: "AI-driven food redistribution resolving surplus and shortage imbalances." },
            { title: "Predictive Monitoring", icon: Zap, desc: "Satellite analysis predicting crop failure and hunger risks before they happen." },
            { title: "Digital Traceability", icon: ShieldCheck, desc: "Blockchain-backed food passports ensuring quality, origin, and sustainability." }
          ].map((feature, i) => (
            <div key={i} className="bg-secondary/40 backdrop-blur-md border border-white/10 rounded-2xl p-6">
              <feature.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-xl font-display font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
