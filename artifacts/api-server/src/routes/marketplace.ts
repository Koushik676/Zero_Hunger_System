import { Router } from "express";
import { db } from "@workspace/db";
import { marketplaceListingsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";

const router = Router();

function computeDiscount(expiryTime: string): { discountedPrice: number; discountPercent: number } {
  const expiry = new Date(expiryTime).getTime();
  const now = Date.now();
  const hoursRemaining = (expiry - now) / (1000 * 60 * 60);

  if (hoursRemaining <= 2) return { discountedPrice: 0, discountPercent: 80 };
  if (hoursRemaining <= 6) return { discountedPrice: 0, discountPercent: 50 };
  if (hoursRemaining <= 12) return { discountedPrice: 0, discountPercent: 30 };
  return { discountedPrice: 0, discountPercent: 10 };
}

router.get("/listings", async (req, res) => {
  let listings = await db.select().from(marketplaceListingsTable);

  if (req.query["category"]) {
    listings = listings.filter((l) => l.category === req.query["category"]);
  }
  if (req.query["vendor_type"]) {
    listings = listings.filter((l) => l.vendorType === req.query["vendor_type"]);
  }

  const mapped = listings.map((l) => ({
    ...l,
    createdAt: l.createdAt.toISOString(),
    imageUrl: l.imageUrl ?? undefined,
  }));
  res.json(mapped);
});

router.post("/listings", async (req, res) => {
  const body = req.body;
  const id = randomUUID();
  const { discountPercent } = computeDiscount(body.expiryTime);
  const discountedPrice = Number((body.originalPrice * (1 - discountPercent / 100)).toFixed(2));

  const [created] = await db
    .insert(marketplaceListingsTable)
    .values({
      id,
      foodItem: body.foodItem,
      vendorName: body.vendorName,
      vendorType: body.vendorType,
      quantity: body.quantity,
      unit: body.unit,
      originalPrice: body.originalPrice,
      discountedPrice,
      discountPercent,
      expiryTime: body.expiryTime,
      pickupLocation: body.pickupLocation,
      city: body.city,
      category: body.category,
      status: "available",
    })
    .returning();

  res.status(201).json({ ...created, createdAt: created!.createdAt.toISOString() });
});

router.post("/listings/:id/purchase", async (req, res) => {
  const id = req.params["id"];
  const body = req.body;

  const [listing] = await db.select().from(marketplaceListingsTable).where(eq(marketplaceListingsTable.id, id));
  if (!listing) {
    res.status(404).json({ error: "Listing not found" });
    return;
  }

  await db
    .update(marketplaceListingsTable)
    .set({ status: "reserved" })
    .where(eq(marketplaceListingsTable.id, id));

  res.json({
    orderId: randomUUID(),
    listingId: id,
    quantity: body.quantity,
    totalPrice: Number((listing.discountedPrice * body.quantity).toFixed(2)),
    pickupCode: `FG-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    confirmedAt: new Date().toISOString(),
  });
});

export default router;
