import { Router } from "express";
import { db } from "@workspace/db";
import { foodKiosksTable, kioskItemsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  let kiosks = await db.select().from(foodKiosksTable);
  if (req.query["city"]) {
    kiosks = kiosks.filter((k) => k.city === req.query["city"]);
  }
  res.json(kiosks);
});

router.get("/:id/inventory", async (req, res) => {
  const id = req.params["id"];
  const items = await db.select().from(kioskItemsTable).where(eq(kioskItemsTable.kioskId, id));
  res.json(items);
});

export default router;
