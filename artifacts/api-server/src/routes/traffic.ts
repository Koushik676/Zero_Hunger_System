import { Router } from "express";
import { db } from "@workspace/db";
import { foodRoutesTable, citiesFoodStatusTable } from "@workspace/db/schema";

const router = Router();

router.get("/routes", async (_req, res) => {
  const routes = await db.select().from(foodRoutesTable);
  res.json(routes);
});

router.get("/cities", async (_req, res) => {
  const cities = await db.select().from(citiesFoodStatusTable);
  res.json(cities);
});

export default router;
