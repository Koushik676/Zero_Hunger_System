import { Router } from "express";
import { db } from "@workspace/db";
import { foodRoutesTable, foodPassportsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/impact", async (_req, res) => {
  const routes = await db.select().from(foodRoutesTable).limit(100);

  const transportEmissions = routes.reduce((sum, r) => sum + r.carbonCost, 0);
  const productionEmissions = 18450;
  const wasteEmissions = 12300;
  const totalEmissions = transportEmissions + productionEmissions + wasteEmissions;
  const emissionsAvoided = totalEmissions * 0.23;

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyTrend = months.map((month, i) => ({
    month,
    transport: Math.round(1200 + Math.sin(i * 0.5) * 300 + Math.random() * 100),
    production: Math.round(1500 + Math.cos(i * 0.4) * 200 + Math.random() * 80),
    waste: Math.round(800 + Math.sin(i * 0.6) * 150 + Math.random() * 60),
    total: Math.round(3500 + Math.sin(i * 0.3) * 400 + Math.random() * 150),
  }));

  const breakdown = [
    { name: "Transport", value: transportEmissions, percentage: Math.round((transportEmissions / totalEmissions) * 100) },
    { name: "Production", value: productionEmissions, percentage: Math.round((productionEmissions / totalEmissions) * 100) },
    { name: "Food Waste", value: wasteEmissions, percentage: Math.round((wasteEmissions / totalEmissions) * 100) },
  ];

  res.json({
    transportEmissions: Math.round(transportEmissions),
    productionEmissions,
    wasteEmissions,
    totalEmissions: Math.round(totalEmissions),
    emissionsAvoided: Math.round(emissionsAvoided),
    sustainabilityScore: 67,
    monthlyTrend,
    categoricalBreakdown: breakdown,
  });
});

router.get("/food-items/:id/score", async (req, res) => {
  const id = req.params["id"];
  const [item] = await db.select().from(foodPassportsTable).where(eq(foodPassportsTable.id, id));
  if (!item) {
    res.status(404).json({ error: "Food item not found" });
    return;
  }
  res.json({
    foodItemId: id,
    sustainabilityScore: item.sustainabilityScore,
    transportEmissions: item.carbonFootprint * 0.4,
    productionEmissions: item.carbonFootprint * 0.6,
    wasteRisk: 100 - item.freshnessScore,
    certification: (item.certifications as string[]).join(", ") || "Standard",
  });
});

export default router;
