import { Router } from "express";

const router = Router();

const scenarios = [
  {
    id: "redistribute-1",
    name: "Global Surplus Redistribution",
    description: "Move surplus food from Europe and North America to shortage zones in Sub-Saharan Africa",
    type: "redistribution" as const,
    parameters: { fromRegions: ["Europe", "North America"], toRegions: ["Sub-Saharan Africa"], quantity: 50000 },
  },
  {
    id: "disaster-1",
    name: "Flood Response Simulation",
    description: "Simulate food response to major flood event in South Asia",
    type: "disaster" as const,
    parameters: { disaster: "flood", region: "South Asia", severity: "critical", affectedPop: 5000000 },
  },
  {
    id: "demand-1",
    name: "Urban Demand Spike",
    description: "Simulate sudden 40% demand increase in major metropolitan areas",
    type: "demand_spike" as const,
    parameters: { cities: ["New York", "London", "Tokyo"], increasePercent: 40 },
  },
  {
    id: "supply-1",
    name: "Supply Chain Disruption",
    description: "Model impact of major port closure on global food distribution",
    type: "supply_chain" as const,
    parameters: { affectedPort: "Shanghai", durationDays: 14 },
  },
];

router.get("/scenarios", (_req, res) => {
  res.json(scenarios);
});

router.post("/simulate", (req, res) => {
  const { scenarioId, parameters } = req.body;
  const scenario = scenarios.find((s) => s.id === scenarioId);

  const baseWasteReduction = 25 + Math.random() * 30;
  const baseCO2Saved = 5000 + Math.random() * 15000;
  const baseMeals = 100000 + Math.random() * 500000;
  const citiesAffected = 5 + Math.floor(Math.random() * 20);
  const routesOptimized = 8 + Math.floor(Math.random() * 15);

  const scenarioMultiplier = scenarioId === "disaster-1" ? 1.5 : scenarioId === "redistribute-1" ? 1.3 : 1.0;

  const projectedImpact = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    wasteReduction: Math.min(baseWasteReduction * (1 + (i / 30) * 0.5), 80),
    co2Saved: baseCO2Saved * (i / 30),
    mealsProvided: baseMeals * (i / 30) * scenarioMultiplier,
  }));

  res.json({
    scenarioId,
    wasteReductionPercent: Math.round(baseWasteReduction * scenarioMultiplier * 10) / 10,
    co2Saved: Math.round(baseCO2Saved * scenarioMultiplier),
    mealsProvided: Math.round(baseMeals * scenarioMultiplier),
    citiesAffected,
    routesOptimized,
    outcome: `Simulation complete. ${scenario?.name ?? "Custom scenario"} shows significant improvement in food distribution efficiency.`,
    projectedImpact,
  });
});

export default router;
