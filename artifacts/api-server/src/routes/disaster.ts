import { Router } from "express";
import { db } from "@workspace/db";
import { disasterEventsTable, emergencyRoutesTable } from "@workspace/db/schema";

const router = Router();

router.get("/events", async (_req, res) => {
  const events = await db.select().from(disasterEventsTable);
  res.json(events);
});

router.get("/response-routes", async (_req, res) => {
  const routes = await db.select().from(emergencyRoutesTable);
  res.json(routes);
});

export default router;
