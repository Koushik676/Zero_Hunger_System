import { Router } from "express";
import { db } from "@workspace/db";
import { satelliteRegionsTable, satelliteAlertsTable, farmsTable } from "@workspace/db/schema";

const router = Router();

router.get("/regions", async (_req, res) => {
  const regions = await db.select().from(satelliteRegionsTable);
  const mapped = regions.map((r) => ({
    ...r,
    lastUpdated: r.lastUpdated.toISOString(),
  }));
  res.json(mapped);
});

router.get("/alerts", async (_req, res) => {
  const alerts = await db.select().from(satelliteAlertsTable);
  const mapped = alerts.map((a) => ({
    ...a,
    timestamp: a.timestamp.toISOString(),
  }));
  res.json(mapped);
});

router.get("/farms", async (_req, res) => {
  const farms = await db.select().from(farmsTable);
  res.json(farms);
});

export default router;
