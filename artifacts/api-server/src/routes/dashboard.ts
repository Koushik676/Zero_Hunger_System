import { Router } from "express";
import { db } from "@workspace/db";
import {
  satelliteRegionsTable,
  citiesFoodStatusTable,
  foodRoutesTable,
  disasterEventsTable,
  foodAlertsTable,
} from "@workspace/db/schema";

const router = Router();

router.get("/stats", async (_req, res) => {
  const [regions, cities, routes, disasters] = await Promise.all([
    db.select().from(satelliteRegionsTable),
    db.select().from(citiesFoodStatusTable),
    db.select().from(foodRoutesTable),
    db.select().from(disasterEventsTable),
  ]);

  const activeDisasters = disasters.filter((d) => d.status === "active");
  const surplusCities = cities.filter((c) => c.status === "surplus");
  const shortageCities = cities.filter((c) => c.status === "shortage" || c.status === "critical");
  const activeRoutes = routes.filter((r) => r.status === "active");

  const totalSurplus = surplusCities.reduce((sum, c) => sum + c.surplusTons, 0);
  const totalShortage = shortageCities.reduce((sum, c) => sum + c.shortageTons, 0);

  res.json({
    totalFoodSurplus: totalSurplus,
    totalFoodShortage: totalShortage,
    activeRoutes: activeRoutes.length,
    disasterAlerts: activeDisasters.length,
    carbonEmissions: activeRoutes.reduce((sum, r) => sum + r.carbonCost, 0),
    wasteReduction: 34.7,
    regionsMonitored: regions.length,
    foodSavedToday: 1247.5,
  });
});

router.get("/map-data", async (_req, res) => {
  const [cities, routes, disasters] = await Promise.all([
    db.select().from(citiesFoodStatusTable),
    db.select().from(foodRoutesTable),
    db.select().from(disasterEventsTable),
  ]);

  const surplusZones = cities
    .filter((c) => c.status === "surplus")
    .map((c) => ({
      id: c.id,
      name: c.city,
      lat: c.lat,
      lng: c.lng,
      intensity: c.supplyLevel,
      quantity: c.surplusTons,
      type: "surplus" as const,
    }));

  const shortageZones = cities
    .filter((c) => c.status === "shortage" || c.status === "critical")
    .map((c) => ({
      id: c.id,
      name: c.city,
      lat: c.lat,
      lng: c.lng,
      intensity: c.demandLevel,
      quantity: c.shortageTons,
      type: "shortage" as const,
    }));

  const transportRoutes = routes
    .filter((r) => r.status === "active")
    .map((r) => ({
      id: r.id,
      fromCity: r.fromCity,
      toCity: r.toCity,
      fromLat: r.fromLat,
      fromLng: r.fromLng,
      toLat: r.toLat,
      toLng: r.toLng,
      quantity: r.recommendedQuantity,
      status: r.status,
      carbonEmissions: r.carbonCost,
    }));

  const disastersData = disasters
    .filter((d) => d.status === "active")
    .map((d) => ({
      id: d.id,
      name: d.name,
      type: d.type,
      lat: d.lat,
      lng: d.lng,
      severity: d.severity,
      affectedPopulation: d.affectedPopulation,
    }));

  res.json({ surplusZones, shortageZones, transportRoutes, disasters: disastersData });
});

router.get("/alerts", async (_req, res) => {
  const alerts = await db.select().from(foodAlertsTable).limit(20);
  const mapped = alerts.map((a) => ({
    ...a,
    timestamp: a.timestamp.toISOString(),
  }));
  res.json(mapped);
});

export default router;
