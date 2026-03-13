import { Router } from "express";
import { db } from "@workspace/db";
import { foodHubsTable } from "@workspace/db/schema";

const router = Router();

router.get("/", async (req, res) => {
  let hubs = await db.select().from(foodHubsTable);
  if (req.query["city"]) {
    hubs = hubs.filter((h) => h.city === req.query["city"]);
  }
  res.json(hubs);
});

export default router;
