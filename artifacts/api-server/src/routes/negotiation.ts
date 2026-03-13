import { Router } from "express";
import { db } from "@workspace/db";
import { negotiationSessionsTable } from "@workspace/db/schema";
import { randomUUID } from "crypto";

const router = Router();

router.get("/sessions", async (_req, res) => {
  const sessions = await db.select().from(negotiationSessionsTable);
  const mapped = sessions.map((s) => ({
    ...s,
    createdAt: s.createdAt.toISOString(),
    negotiationHistory: s.negotiationHistory as Array<{
      round: number;
      farmerOffer: number;
      buyerOffer: number;
      gap: number;
      timestamp: string;
    }>,
  }));
  res.json(mapped);
});

router.post("/sessions", async (req, res) => {
  const body = req.body;
  const id = randomUUID();

  const farmerMin = body.farmerMinPrice;
  const buyerMax = body.buyerMaxPrice;
  const midpoint = (farmerMin + buyerMax) / 2;

  const rounds: Array<{ round: number; farmerOffer: number; buyerOffer: number; gap: number; timestamp: string }> = [];
  let farmerOffer = farmerMin * 1.2;
  let buyerOffer = buyerMax * 0.8;

  for (let i = 1; i <= 5; i++) {
    const gap = farmerOffer - buyerOffer;
    rounds.push({
      round: i,
      farmerOffer: Math.round(farmerOffer * 100) / 100,
      buyerOffer: Math.round(buyerOffer * 100) / 100,
      gap: Math.round(gap * 100) / 100,
      timestamp: new Date().toISOString(),
    });

    if (gap <= 0) break;

    farmerOffer = farmerOffer - (farmerOffer - midpoint) * 0.35;
    buyerOffer = buyerOffer + (midpoint - buyerOffer) * 0.35;
  }

  const agreed = Math.round(midpoint * 100) / 100;
  const outcome = agreed >= farmerMin && agreed <= buyerMax ? "agreed" : "failed";

  const [session] = await db
    .insert(negotiationSessionsTable)
    .values({
      id,
      foodItem: body.foodItem,
      farmerAI: body.farmerAI,
      buyerAI: body.buyerAI,
      initialFarmerPrice: body.farmerMinPrice,
      initialBuyerPrice: body.buyerMaxPrice,
      agreedPrice: agreed,
      rounds: rounds.length,
      outcome,
      negotiationHistory: rounds,
      completedAt: new Date().toISOString(),
    })
    .returning();

  res.status(201).json({
    ...session!,
    createdAt: session!.createdAt.toISOString(),
    negotiationHistory: session!.negotiationHistory as typeof rounds,
  });
});

export default router;
