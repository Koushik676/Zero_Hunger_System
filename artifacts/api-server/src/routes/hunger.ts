import { Router } from "express";
import { db } from "@workspace/db";
import { hungerPredictionsTable } from "@workspace/db/schema";

const router = Router();

router.get("/predictions", async (_req, res) => {
  const predictions = await db.select().from(hungerPredictionsTable);
  const mapped = predictions.map((p) => ({
    ...p,
    disasterImpact: p.disasterImpact ?? false,
  }));
  res.json(mapped);
});

router.get("/global-risk", async (_req, res) => {
  const predictions = await db.select().from(hungerPredictionsTable);

  const low = predictions.filter((p) => p.riskLevel === "low").length;
  const medium = predictions.filter((p) => p.riskLevel === "medium").length;
  const high = predictions.filter((p) => p.riskLevel === "high").length;
  const atRisk = predictions.filter((p) => p.riskLevel === "high").reduce((sum, p) => sum + p.affectedPopulation, 0);

  res.json({
    lowRiskRegions: low,
    mediumRiskRegions: medium,
    highRiskRegions: high,
    totalAtRisk: Math.round(atRisk / 1_000_000),
    trendDirection: "worsening",
    lastUpdated: new Date().toISOString(),
  });
});

export default router;
