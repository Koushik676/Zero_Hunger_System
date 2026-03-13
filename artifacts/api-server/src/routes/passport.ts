import { Router } from "express";
import { db } from "@workspace/db";
import { foodPassportsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

const router = Router();

function computeFreshnessScore(harvestDate: string, expiryDate: string): number {
  const harvest = new Date(harvestDate).getTime();
  const expiry = new Date(expiryDate).getTime();
  const now = Date.now();
  if (now >= expiry) return 0;
  const totalLife = expiry - harvest;
  const remaining = expiry - now;
  return Math.round((remaining / totalLife) * 100);
}

function computeSustainabilityScore(certifications: string[], carbonFootprint: number): number {
  const certScore = Math.min(certifications.length * 10, 40);
  const carbonScore = Math.max(0, 60 - carbonFootprint * 2);
  return Math.min(100, Math.round(certScore + carbonScore));
}

router.get("/items", async (_req, res) => {
  const items = await db.select().from(foodPassportsTable);
  const mapped = items.map((i) => ({
    ...i,
    createdAt: i.createdAt.toISOString(),
    certifications: i.certifications as string[],
    qrCode: i.qrCode ?? "",
  }));
  res.json(mapped);
});

router.get("/items/:id", async (req, res) => {
  const id = req.params["id"];
  const [item] = await db.select().from(foodPassportsTable).where(eq(foodPassportsTable.id, id));
  if (!item) {
    res.status(404).json({ error: "Food passport not found" });
    return;
  }
  res.json({
    ...item,
    createdAt: item.createdAt.toISOString(),
    certifications: item.certifications as string[],
    qrCode: item.qrCode ?? "",
  });
});

router.post("/items", async (req, res) => {
  const body = req.body;
  const id = randomUUID();
  const freshness = computeFreshnessScore(body.harvestDate, body.expiryDate);
  const certifications = body.certifications ?? [];
  const carbonFootprint = Math.round(Math.random() * 20 + 5);
  const sustainability = computeSustainabilityScore(certifications, carbonFootprint);

  const [created] = await db
    .insert(foodPassportsTable)
    .values({
      id,
      foodName: body.foodName,
      originFarm: body.originFarm,
      farmCountry: body.farmCountry,
      harvestDate: body.harvestDate,
      transportRoute: body.transportRoute,
      freshnessScore: freshness,
      carbonFootprint,
      category: body.category,
      weight: body.weight,
      certifications,
      expiryDate: body.expiryDate,
      sustainabilityScore: sustainability,
      qrCode: `FOODGRID-${id}`,
    })
    .returning();

  res.status(201).json({
    ...created,
    createdAt: created!.createdAt.toISOString(),
    certifications: created!.certifications as string[],
    qrCode: created!.qrCode ?? "",
  });
});

export default router;
