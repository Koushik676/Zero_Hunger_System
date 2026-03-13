import { Router } from "express";
import { db } from "@workspace/db";
import { farmsTable } from "@workspace/db/schema";

const router = Router();

router.get("/", async (_req, res) => {
  const farms = await db.select().from(farmsTable);
  res.json(farms);
});

export default router;
