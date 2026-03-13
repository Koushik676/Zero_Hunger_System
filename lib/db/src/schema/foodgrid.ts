import { pgTable, text, serial, real, boolean, integer, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const farmsTable = pgTable("farms", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  country: text("country").notNull(),
  region: text("region").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  cropTypes: jsonb("crop_types").notNull().$type<string[]>(),
  areHectares: real("are_hectares").notNull(),
  certifications: jsonb("certifications").notNull().$type<string[]>(),
  sustainabilityRating: real("sustainability_rating").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertFarmSchema = createInsertSchema(farmsTable);
export type InsertFarm = z.infer<typeof insertFarmSchema>;
export type Farm = typeof farmsTable.$inferSelect;

export const satelliteRegionsTable = pgTable("satellite_regions", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  country: text("country").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  cropHealth: real("crop_health").notNull(),
  droughtRisk: real("drought_risk").notNull(),
  floodRisk: real("flood_risk").notNull(),
  estimatedProduction: real("estimated_production").notNull(),
  cropType: text("crop_type").notNull(),
  lastUpdated: timestamp("last_updated").defaultNow().notNull(),
  status: text("status").notNull().$type<"healthy" | "at_risk" | "critical">(),
});
export const insertSatelliteRegionSchema = createInsertSchema(satelliteRegionsTable);
export type InsertSatelliteRegion = z.infer<typeof insertSatelliteRegionSchema>;
export type SatelliteRegion = typeof satelliteRegionsTable.$inferSelect;

export const satelliteAlertsTable = pgTable("satellite_alerts", {
  id: text("id").primaryKey(),
  regionId: text("region_id").notNull(),
  regionName: text("region_name").notNull(),
  alertType: text("alert_type").notNull().$type<"crop_failure" | "drought" | "flood" | "pest" | "frost">(),
  prediction: text("prediction").notNull(),
  probability: real("probability").notNull(),
  timeframeWeeks: real("timeframe_weeks").notNull(),
  severity: text("severity").notNull().$type<"low" | "medium" | "high" | "critical">(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});
export const insertSatelliteAlertSchema = createInsertSchema(satelliteAlertsTable);
export type InsertSatelliteAlert = z.infer<typeof insertSatelliteAlertSchema>;
export type SatelliteAlert = typeof satelliteAlertsTable.$inferSelect;

export const hungerPredictionsTable = pgTable("hunger_predictions", {
  id: text("id").primaryKey(),
  region: text("region").notNull(),
  country: text("country").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  riskLevel: text("risk_level").notNull().$type<"low" | "medium" | "high">(),
  riskScore: real("risk_score").notNull(),
  affectedPopulation: real("affected_population").notNull(),
  cropProductionIndex: real("crop_production_index").notNull(),
  foodSupplyLevel: real("food_supply_level").notNull(),
  disasterImpact: boolean("disaster_impact").notNull(),
  prediction: text("prediction").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export const insertHungerPredictionSchema = createInsertSchema(hungerPredictionsTable);
export type InsertHungerPrediction = z.infer<typeof insertHungerPredictionSchema>;
export type HungerPrediction = typeof hungerPredictionsTable.$inferSelect;

export const foodPassportsTable = pgTable("food_passports", {
  id: text("id").primaryKey(),
  foodName: text("food_name").notNull(),
  originFarm: text("origin_farm").notNull(),
  farmCountry: text("farm_country").notNull(),
  harvestDate: text("harvest_date").notNull(),
  transportRoute: text("transport_route").notNull(),
  freshnessScore: real("freshness_score").notNull(),
  carbonFootprint: real("carbon_footprint").notNull(),
  category: text("category").notNull(),
  weight: real("weight").notNull(),
  certifications: jsonb("certifications").notNull().$type<string[]>(),
  qrCode: text("qr_code"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  expiryDate: text("expiry_date").notNull(),
  sustainabilityScore: real("sustainability_score").notNull(),
});
export const insertFoodPassportSchema = createInsertSchema(foodPassportsTable);
export type InsertFoodPassport = z.infer<typeof insertFoodPassportSchema>;
export type FoodPassport = typeof foodPassportsTable.$inferSelect;

export const citiesFoodStatusTable = pgTable("cities_food_status", {
  id: text("id").primaryKey(),
  city: text("city").notNull(),
  country: text("country").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  supplyLevel: real("supply_level").notNull(),
  demandLevel: real("demand_level").notNull(),
  status: text("status").notNull().$type<"surplus" | "balanced" | "shortage" | "critical">(),
  surplusTons: real("surplus_tons").notNull(),
  shortageTons: real("shortage_tons").notNull(),
  population: real("population").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
export const insertCityFoodStatusSchema = createInsertSchema(citiesFoodStatusTable);
export type InsertCityFoodStatus = z.infer<typeof insertCityFoodStatusSchema>;
export type CityFoodStatus = typeof citiesFoodStatusTable.$inferSelect;

export const foodRoutesTable = pgTable("food_routes", {
  id: text("id").primaryKey(),
  fromCity: text("from_city").notNull(),
  toCity: text("to_city").notNull(),
  fromLat: real("from_lat").notNull(),
  fromLng: real("from_lng").notNull(),
  toLat: real("to_lat").notNull(),
  toLng: real("to_lng").notNull(),
  surplusAmount: real("surplus_amount").notNull(),
  shortageAmount: real("shortage_amount").notNull(),
  recommendedQuantity: real("recommended_quantity").notNull(),
  transportMode: text("transport_mode").notNull().$type<"truck" | "train" | "ship" | "air">(),
  estimatedTime: real("estimated_time").notNull(),
  carbonCost: real("carbon_cost").notNull(),
  priority: text("priority").notNull().$type<"low" | "medium" | "high" | "emergency">(),
  status: text("status").notNull().$type<"recommended" | "active" | "completed">(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertFoodRouteSchema = createInsertSchema(foodRoutesTable);
export type InsertFoodRoute = z.infer<typeof insertFoodRouteSchema>;
export type FoodRoute = typeof foodRoutesTable.$inferSelect;

export const marketplaceListingsTable = pgTable("marketplace_listings", {
  id: text("id").primaryKey(),
  foodItem: text("food_item").notNull(),
  vendorName: text("vendor_name").notNull(),
  vendorType: text("vendor_type").notNull().$type<"restaurant" | "supermarket" | "farm" | "ngo">(),
  quantity: real("quantity").notNull(),
  unit: text("unit").notNull(),
  originalPrice: real("original_price").notNull(),
  discountedPrice: real("discounted_price").notNull(),
  discountPercent: real("discount_percent").notNull(),
  expiryTime: text("expiry_time").notNull(),
  pickupLocation: text("pickup_location").notNull(),
  city: text("city").notNull(),
  category: text("category").notNull(),
  status: text("status").notNull().$type<"available" | "reserved" | "sold">(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const insertMarketplaceListingSchema = createInsertSchema(marketplaceListingsTable);
export type InsertMarketplaceListing = z.infer<typeof insertMarketplaceListingSchema>;
export type MarketplaceListing = typeof marketplaceListingsTable.$inferSelect;

export const foodKiosksTable = pgTable("food_kiosks", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  address: text("address").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  status: text("status").notNull().$type<"active" | "low_stock" | "offline">(),
  availableMeals: integer("available_meals").notNull(),
  operatingHours: text("operating_hours").notNull(),
  lastRestocked: text("last_restocked").notNull(),
});
export const insertFoodKioskSchema = createInsertSchema(foodKiosksTable);
export type InsertFoodKiosk = z.infer<typeof insertFoodKioskSchema>;
export type FoodKiosk = typeof foodKiosksTable.$inferSelect;

export const kioskItemsTable = pgTable("kiosk_items", {
  id: text("id").primaryKey(),
  kioskId: text("kiosk_id").notNull(),
  mealName: text("meal_name").notNull(),
  description: text("description").notNull(),
  quantity: integer("quantity").notNull(),
  price: real("price").notNull(),
  category: text("category").notNull(),
  expiryTime: text("expiry_time").notNull(),
  calories: integer("calories").notNull(),
});
export const insertKioskItemSchema = createInsertSchema(kioskItemsTable);
export type InsertKioskItem = z.infer<typeof insertKioskItemSchema>;
export type KioskItem = typeof kioskItemsTable.$inferSelect;

export const disasterEventsTable = pgTable("disaster_events", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull().$type<"flood" | "drought" | "earthquake" | "conflict" | "other">(),
  region: text("region").notNull(),
  country: text("country").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  severity: text("severity").notNull().$type<"low" | "medium" | "high" | "critical">(),
  affectedPopulation: real("affected_population").notNull(),
  startDate: text("start_date").notNull(),
  status: text("status").notNull().$type<"active" | "monitoring" | "resolved">(),
  emergencyModeActive: boolean("emergency_mode_active").notNull(),
  foodRequiredTons: real("food_required_tons").notNull(),
});
export const insertDisasterEventSchema = createInsertSchema(disasterEventsTable);
export type InsertDisasterEvent = z.infer<typeof insertDisasterEventSchema>;
export type DisasterEvent = typeof disasterEventsTable.$inferSelect;

export const emergencyRoutesTable = pgTable("emergency_routes", {
  id: text("id").primaryKey(),
  disasterId: text("disaster_id").notNull(),
  fromLocation: text("from_location").notNull(),
  toDisasterZone: text("to_disaster_zone").notNull(),
  fromLat: real("from_lat").notNull(),
  fromLng: real("from_lng").notNull(),
  toLat: real("to_lat").notNull(),
  toLng: real("to_lng").notNull(),
  quantity: real("quantity").notNull(),
  transportMode: text("transport_mode").notNull().$type<"truck" | "air" | "ship" | "helicopter">(),
  eta: text("eta").notNull(),
  status: text("status").notNull().$type<"dispatched" | "in_transit" | "delivered">(),
});
export const insertEmergencyRouteSchema = createInsertSchema(emergencyRoutesTable);
export type InsertEmergencyRoute = z.infer<typeof insertEmergencyRouteSchema>;
export type EmergencyRoute = typeof emergencyRoutesTable.$inferSelect;

export const foodHubsTable = pgTable("food_hubs", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  city: text("city").notNull(),
  country: text("country").notNull(),
  lat: real("lat").notNull(),
  lng: real("lng").notNull(),
  storageCapacity: real("storage_capacity").notNull(),
  currentStock: real("current_stock").notNull(),
  status: text("status").notNull().$type<"operational" | "at_capacity" | "emergency_mode" | "maintenance">(),
  managedBy: text("managed_by").notNull(),
  redistributionRoutes: integer("redistribution_routes").notNull(),
  emergencySupplyDays: real("emergency_supply_days").notNull(),
});
export const insertFoodHubSchema = createInsertSchema(foodHubsTable);
export type InsertFoodHub = z.infer<typeof insertFoodHubSchema>;
export type FoodHub = typeof foodHubsTable.$inferSelect;

export const negotiationSessionsTable = pgTable("negotiation_sessions", {
  id: text("id").primaryKey(),
  foodItem: text("food_item").notNull(),
  farmerAI: text("farmer_ai").notNull(),
  buyerAI: text("buyer_ai").notNull(),
  initialFarmerPrice: real("initial_farmer_price").notNull(),
  initialBuyerPrice: real("initial_buyer_price").notNull(),
  agreedPrice: real("agreed_price").notNull(),
  rounds: integer("rounds").notNull(),
  outcome: text("outcome").notNull().$type<"pending" | "agreed" | "failed" | "in_progress">(),
  negotiationHistory: jsonb("negotiation_history").notNull().$type<Array<{ round: number; farmerOffer: number; buyerOffer: number; gap: number; timestamp: string }>>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  completedAt: text("completed_at"),
});
export const insertNegotiationSessionSchema = createInsertSchema(negotiationSessionsTable);
export type InsertNegotiationSession = z.infer<typeof insertNegotiationSessionSchema>;
export type NegotiationSession = typeof negotiationSessionsTable.$inferSelect;

export const foodAlertsTable = pgTable("food_alerts", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  severity: text("severity").notNull().$type<"info" | "warning" | "critical">(),
  region: text("region").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  type: text("type").notNull().$type<"crop_failure" | "shortage" | "disaster" | "surplus" | "route_update">(),
});
export const insertFoodAlertSchema = createInsertSchema(foodAlertsTable);
export type InsertFoodAlert = z.infer<typeof insertFoodAlertSchema>;
export type FoodAlert = typeof foodAlertsTable.$inferSelect;
