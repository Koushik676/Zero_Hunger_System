import { db } from "@workspace/db";
import {
  farmsTable,
  satelliteRegionsTable,
  satelliteAlertsTable,
  hungerPredictionsTable,
  foodPassportsTable,
  citiesFoodStatusTable,
  foodRoutesTable,
  marketplaceListingsTable,
  foodKiosksTable,
  kioskItemsTable,
  disasterEventsTable,
  emergencyRoutesTable,
  foodHubsTable,
  negotiationSessionsTable,
  foodAlertsTable,
} from "@workspace/db";

async function seed() {
  console.log("Seeding FoodGrid AI database...");

  // Clear existing data
  await db.delete(negotiationSessionsTable);
  await db.delete(foodAlertsTable);
  await db.delete(emergencyRoutesTable);
  await db.delete(disasterEventsTable);
  await db.delete(kioskItemsTable);
  await db.delete(foodKiosksTable);
  await db.delete(marketplaceListingsTable);
  await db.delete(foodRoutesTable);
  await db.delete(citiesFoodStatusTable);
  await db.delete(foodPassportsTable);
  await db.delete(hungerPredictionsTable);
  await db.delete(satelliteAlertsTable);
  await db.delete(satelliteRegionsTable);
  await db.delete(farmsTable);

  // Farms
  await db.insert(farmsTable).values([
    { id: "farm-1", name: "Green Valley Organic Farm", country: "United States", region: "California", lat: 37.7749, lng: -122.4194, cropTypes: ["wheat", "corn", "soybeans"], areHectares: 450, certifications: ["USDA Organic", "Fair Trade"], sustainabilityRating: 92 },
    { id: "farm-2", name: "Prairie Gold Agricultural", country: "Canada", region: "Saskatchewan", lat: 52.1579, lng: -106.6702, cropTypes: ["wheat", "canola", "barley"], areHectares: 1200, certifications: ["GlobalG.A.P."], sustainabilityRating: 78 },
    { id: "farm-3", name: "La Finca Sostenible", country: "Brazil", region: "São Paulo", lat: -23.5505, lng: -46.6333, cropTypes: ["sugarcane", "coffee", "oranges"], areHectares: 800, certifications: ["Rainforest Alliance", "Fair Trade"], sustainabilityRating: 88 },
    { id: "farm-4", name: "Nile Delta Harvest", country: "Egypt", region: "Nile Delta", lat: 30.8025, lng: 30.9935, cropTypes: ["rice", "cotton", "wheat"], areHectares: 350, certifications: ["SQF"], sustainabilityRating: 65 },
    { id: "farm-5", name: "Punjab Agri Corp", country: "India", region: "Punjab", lat: 30.9010, lng: 75.8573, cropTypes: ["wheat", "rice", "sugarcane"], areHectares: 620, certifications: ["APEDA"], sustainabilityRating: 71 },
    { id: "farm-6", name: "Loire Valley Fresh", country: "France", region: "Pays de la Loire", lat: 47.4784, lng: -0.5632, cropTypes: ["grapes", "vegetables", "wheat"], areHectares: 280, certifications: ["AB Organic", "GlobalG.A.P."], sustainabilityRating: 95 },
    { id: "farm-7", name: "Pampas Agricultural Co", country: "Argentina", region: "Buenos Aires", lat: -34.6037, lng: -58.3816, cropTypes: ["soybeans", "corn", "sunflower"], areHectares: 1800, certifications: ["SQF"], sustainabilityRating: 73 },
    { id: "farm-8", name: "Great Rift Valley Farm", country: "Kenya", region: "Rift Valley", lat: -0.0236, lng: 37.9062, cropTypes: ["coffee", "tea", "vegetables"], areHectares: 230, certifications: ["Fair Trade", "Rainforest Alliance"], sustainabilityRating: 84 },
  ]);

  // Satellite regions
  await db.insert(satelliteRegionsTable).values([
    { id: "reg-1", name: "Central Valley", country: "United States", lat: 36.7783, lng: -119.4179, cropHealth: 87, droughtRisk: 65, floodRisk: 15, estimatedProduction: 45000, cropType: "Wheat & Corn", status: "at_risk" },
    { id: "reg-2", name: "Yangtze Delta", country: "China", lat: 31.2304, lng: 121.4737, cropHealth: 92, droughtRisk: 20, floodRisk: 55, estimatedProduction: 120000, cropType: "Rice", status: "healthy" },
    { id: "reg-3", name: "Sahel Belt", country: "Niger", lat: 13.5137, lng: 2.1098, cropHealth: 31, droughtRisk: 92, floodRisk: 8, estimatedProduction: 8500, cropType: "Millet & Sorghum", status: "critical" },
    { id: "reg-4", name: "Ukrainian Breadbasket", country: "Ukraine", lat: 48.3794, lng: 31.1656, cropHealth: 61, droughtRisk: 35, floodRisk: 25, estimatedProduction: 65000, cropType: "Wheat & Sunflower", status: "at_risk" },
    { id: "reg-5", name: "Mekong Delta", country: "Vietnam", lat: 10.4544, lng: 105.6355, cropHealth: 88, droughtRisk: 30, floodRisk: 70, estimatedProduction: 28000, cropType: "Rice", status: "at_risk" },
    { id: "reg-6", name: "Po Valley", country: "Italy", lat: 44.6488, lng: 10.9255, cropHealth: 94, droughtRisk: 25, floodRisk: 30, estimatedProduction: 22000, cropType: "Wheat & Corn", status: "healthy" },
    { id: "reg-7", name: "Indus Plain", country: "Pakistan", lat: 30.3753, lng: 69.3451, cropHealth: 55, droughtRisk: 60, floodRisk: 45, estimatedProduction: 31000, cropType: "Wheat & Cotton", status: "at_risk" },
    { id: "reg-8", name: "Amazon Cerrado", country: "Brazil", lat: -14.2400, lng: -51.9253, cropHealth: 78, droughtRisk: 40, floodRisk: 20, estimatedProduction: 85000, cropType: "Soybeans & Corn", status: "healthy" },
    { id: "reg-9", name: "Great Plains North", country: "Canada", lat: 53.9333, lng: -116.5765, cropHealth: 83, droughtRisk: 30, floodRisk: 20, estimatedProduction: 55000, cropType: "Canola & Wheat", status: "healthy" },
    { id: "reg-10", name: "Horn of Africa", country: "Somalia", lat: 5.1521, lng: 46.1996, cropHealth: 18, droughtRisk: 97, floodRisk: 5, estimatedProduction: 2100, cropType: "Sorghum & Maize", status: "critical" },
  ]);

  // Satellite alerts
  const now = new Date();
  await db.insert(satelliteAlertsTable).values([
    { id: "sal-1", regionId: "reg-10", regionName: "Horn of Africa", alertType: "drought", prediction: "Potential crop failure in Horn of Africa within 2 weeks due to extreme drought conditions", probability: 94, timeframeWeeks: 2, severity: "critical", timestamp: now },
    { id: "sal-2", regionId: "reg-3", regionName: "Sahel Belt", alertType: "drought", prediction: "Critical crop production deficit expected in Sahel Belt within 3 weeks", probability: 88, timeframeWeeks: 3, severity: "critical", timestamp: new Date(now.getTime() - 2*3600000) },
    { id: "sal-3", regionId: "reg-4", regionName: "Ukrainian Breadbasket", alertType: "crop_failure", prediction: "Wheat yield reduction of 40% projected for Ukrainian Breadbasket due to conflict disruption", probability: 76, timeframeWeeks: 4, severity: "high", timestamp: new Date(now.getTime() - 4*3600000) },
    { id: "sal-4", regionId: "reg-5", regionName: "Mekong Delta", alertType: "flood", prediction: "Severe flooding risk may damage rice crop in Mekong Delta within 1 week", probability: 71, timeframeWeeks: 1, severity: "high", timestamp: new Date(now.getTime() - 6*3600000) },
    { id: "sal-5", regionId: "reg-1", regionName: "Central Valley", alertType: "drought", prediction: "Extended drought conditions may reduce wheat yield by 25% in Central Valley", probability: 63, timeframeWeeks: 6, severity: "medium", timestamp: new Date(now.getTime() - 8*3600000) },
    { id: "sal-6", regionId: "reg-7", regionName: "Indus Plain", alertType: "frost", prediction: "Early frost event could damage winter crop germination in Indus Plain", probability: 45, timeframeWeeks: 8, severity: "medium", timestamp: new Date(now.getTime() - 10*3600000) },
  ]);

  // Hunger predictions
  await db.insert(hungerPredictionsTable).values([
    { id: "hp-1", region: "Horn of Africa", country: "Somalia", lat: 5.1521, lng: 46.1996, riskLevel: "high", riskScore: 94, affectedPopulation: 4200000, cropProductionIndex: 18, foodSupplyLevel: 12, disasterImpact: true, prediction: "Extreme hunger risk. Immediate intervention required within 2 weeks." },
    { id: "hp-2", region: "Sahel", country: "Niger", lat: 13.5137, lng: 2.1098, riskLevel: "high", riskScore: 88, affectedPopulation: 3100000, cropProductionIndex: 25, foodSupplyLevel: 18, disasterImpact: true, prediction: "Critical food insecurity. Emergency food corridors needed." },
    { id: "hp-3", region: "Yemen", country: "Yemen", lat: 15.5527, lng: 48.5164, riskLevel: "high", riskScore: 91, affectedPopulation: 5800000, cropProductionIndex: 15, foodSupplyLevel: 9, disasterImpact: true, prediction: "Severe humanitarian crisis. Conflict-exacerbated food shortage." },
    { id: "hp-4", region: "Haiti", country: "Haiti", lat: 18.9712, lng: -72.2852, riskLevel: "high", riskScore: 82, affectedPopulation: 2300000, cropProductionIndex: 32, foodSupplyLevel: 22, disasterImpact: true, prediction: "High hunger risk due to political instability and infrastructure collapse." },
    { id: "hp-5", region: "South Sudan", country: "South Sudan", lat: 4.8594, lng: 31.5713, riskLevel: "high", riskScore: 89, affectedPopulation: 6100000, cropProductionIndex: 22, foodSupplyLevel: 15, disasterImpact: true, prediction: "Critical malnutrition levels. Emergency food airlift recommended." },
    { id: "hp-6", region: "Eastern Ukraine", country: "Ukraine", lat: 49.0139, lng: 31.2858, riskLevel: "medium", riskScore: 62, affectedPopulation: 1800000, cropProductionIndex: 55, foodSupplyLevel: 35, disasterImpact: true, prediction: "Moderate food insecurity due to conflict disruption of supply chains." },
    { id: "hp-7", region: "Venezuela", country: "Venezuela", lat: 6.4238, lng: -66.5897, riskLevel: "medium", riskScore: 68, affectedPopulation: 2900000, cropProductionIndex: 40, foodSupplyLevel: 28, disasterImpact: false, prediction: "Elevated hunger risk from economic collapse affecting food imports." },
    { id: "hp-8", region: "Bangladesh Coast", country: "Bangladesh", lat: 23.6850, lng: 90.3563, riskLevel: "medium", riskScore: 58, affectedPopulation: 1400000, cropProductionIndex: 62, foodSupplyLevel: 42, disasterImpact: true, prediction: "Moderate risk from coastal flooding affecting agricultural zones." },
    { id: "hp-9", region: "Western Europe", country: "France", lat: 46.2276, lng: 2.2137, riskLevel: "low", riskScore: 12, affectedPopulation: 85000, cropProductionIndex: 92, foodSupplyLevel: 95, disasterImpact: false, prediction: "Low food insecurity. Strong distribution networks and supply levels." },
    { id: "hp-10", region: "North America", country: "United States", lat: 37.0902, lng: -95.7129, riskLevel: "low", riskScore: 8, affectedPopulation: 320000, cropProductionIndex: 95, foodSupplyLevel: 98, disasterImpact: false, prediction: "Minimal hunger risk. Monitor food bank utilization in urban centers." },
    { id: "hp-11", region: "Southeast Asia", country: "Thailand", lat: 15.8700, lng: 100.9925, riskLevel: "low", riskScore: 18, affectedPopulation: 180000, cropProductionIndex: 88, foodSupplyLevel: 82, disasterImpact: false, prediction: "Low risk with adequate rice production and regional trade." },
  ]);

  // Food passports
  const tomorrow = new Date(now.getTime() + 24*3600*1000).toISOString().split("T")[0]!;
  const nextWeek = new Date(now.getTime() + 7*24*3600*1000).toISOString().split("T")[0]!;
  const nextMonth = new Date(now.getTime() + 30*24*3600*1000).toISOString().split("T")[0]!;
  await db.insert(foodPassportsTable).values([
    { id: "fp-1", foodName: "Organic Red Wheat", originFarm: "Green Valley Organic Farm", farmCountry: "United States", harvestDate: "2026-03-01", transportRoute: "California → Chicago → New York", freshnessScore: 85, carbonFootprint: 8.5, category: "Grain", weight: 1000, certifications: ["USDA Organic", "Fair Trade"], qrCode: "FOODGRID-fp-1", expiryDate: nextMonth, sustainabilityScore: 91 },
    { id: "fp-2", foodName: "Arabica Coffee Beans", originFarm: "Great Rift Valley Farm", farmCountry: "Kenya", harvestDate: "2026-02-15", transportRoute: "Nairobi → Mombasa Port → Rotterdam → London", freshnessScore: 78, carbonFootprint: 22.3, category: "Beverage", weight: 50, certifications: ["Fair Trade", "Rainforest Alliance"], qrCode: "FOODGRID-fp-2", expiryDate: nextMonth, sustainabilityScore: 88 },
    { id: "fp-3", foodName: "Basmati Rice", originFarm: "Punjab Agri Corp", farmCountry: "India", harvestDate: "2026-03-05", transportRoute: "Amritsar → Mumbai → Singapore → Tokyo", freshnessScore: 92, carbonFootprint: 14.7, category: "Grain", weight: 500, certifications: ["APEDA"], qrCode: "FOODGRID-fp-3", expiryDate: nextMonth, sustainabilityScore: 74 },
    { id: "fp-4", foodName: "French Lavender Honey", originFarm: "Loire Valley Fresh", farmCountry: "France", harvestDate: "2026-02-28", transportRoute: "Nantes → Paris Distribution → Berlin", freshnessScore: 95, carbonFootprint: 3.2, category: "Sweetener", weight: 25, certifications: ["AB Organic", "GlobalG.A.P."], qrCode: "FOODGRID-fp-4", expiryDate: nextMonth, sustainabilityScore: 97 },
    { id: "fp-5", foodName: "Brazilian Orange Juice", originFarm: "La Finca Sostenible", farmCountry: "Brazil", harvestDate: "2026-03-10", transportRoute: "São Paulo → Santos Port → Rotterdam → Distribution", freshnessScore: 71, carbonFootprint: 18.9, category: "Beverage", weight: 200, certifications: ["Rainforest Alliance"], qrCode: "FOODGRID-fp-5", expiryDate: tomorrow, sustainabilityScore: 82 },
    { id: "fp-6", foodName: "Argentine Soybeans", originFarm: "Pampas Agricultural Co", farmCountry: "Argentina", harvestDate: "2026-03-08", transportRoute: "Buenos Aires → Brazil → Asia Pacific", freshnessScore: 88, carbonFootprint: 25.1, category: "Legume", weight: 2000, certifications: ["SQF"], qrCode: "FOODGRID-fp-6", expiryDate: nextMonth, sustainabilityScore: 69 },
  ]);

  // Cities food status
  await db.insert(citiesFoodStatusTable).values([
    { id: "city-1", city: "New York", country: "United States", lat: 40.7128, lng: -74.0060, supplyLevel: 82, demandLevel: 75, status: "surplus", surplusTons: 2400, shortageTons: 0, population: 8336817 },
    { id: "city-2", city: "London", country: "United Kingdom", lat: 51.5074, lng: -0.1278, supplyLevel: 88, demandLevel: 71, status: "surplus", surplusTons: 1800, shortageTons: 0, population: 8982000 },
    { id: "city-3", city: "Tokyo", country: "Japan", lat: 35.6762, lng: 139.6503, supplyLevel: 79, demandLevel: 91, status: "shortage", surplusTons: 0, shortageTons: 1200, population: 13960000 },
    { id: "city-4", city: "Mogadishu", country: "Somalia", lat: 2.0469, lng: 45.3182, supplyLevel: 15, demandLevel: 98, status: "critical", surplusTons: 0, shortageTons: 8500, population: 2587000 },
    { id: "city-5", city: "Paris", country: "France", lat: 48.8566, lng: 2.3522, supplyLevel: 91, demandLevel: 68, status: "surplus", surplusTons: 3200, shortageTons: 0, population: 2161000 },
    { id: "city-6", city: "Mumbai", country: "India", lat: 19.0760, lng: 72.8777, supplyLevel: 65, demandLevel: 82, status: "shortage", surplusTons: 0, shortageTons: 2800, population: 20667656 },
    { id: "city-7", city: "São Paulo", country: "Brazil", lat: -23.5505, lng: -46.6333, supplyLevel: 76, demandLevel: 70, status: "balanced", surplusTons: 400, shortageTons: 0, population: 12325232 },
    { id: "city-8", city: "Niamey", country: "Niger", lat: 13.5137, lng: 2.1098, supplyLevel: 22, demandLevel: 96, status: "critical", surplusTons: 0, shortageTons: 6200, population: 1026848 },
    { id: "city-9", city: "Beijing", country: "China", lat: 39.9042, lng: 116.4074, supplyLevel: 84, demandLevel: 79, status: "surplus", surplusTons: 5800, shortageTons: 0, population: 21540000 },
    { id: "city-10", city: "Lagos", country: "Nigeria", lat: 6.5244, lng: 3.3792, supplyLevel: 48, demandLevel: 72, status: "shortage", surplusTons: 0, shortageTons: 3100, population: 14862111 },
    { id: "city-11", city: "Amsterdam", country: "Netherlands", lat: 52.3676, lng: 4.9041, supplyLevel: 95, demandLevel: 60, status: "surplus", surplusTons: 4100, shortageTons: 0, population: 921402 },
    { id: "city-12", city: "Addis Ababa", country: "Ethiopia", lat: 9.1450, lng: 40.4897, supplyLevel: 35, demandLevel: 88, status: "critical", surplusTons: 0, shortageTons: 7800, population: 5005524 },
  ]);

  // Food routes
  await db.insert(foodRoutesTable).values([
    { id: "route-1", fromCity: "New York", toCity: "Mogadishu", fromLat: 40.7128, fromLng: -74.0060, toLat: 2.0469, toLng: 45.3182, surplusAmount: 2400, shortageAmount: 8500, recommendedQuantity: 2000, transportMode: "ship", estimatedTime: 168, carbonCost: 3200, priority: "emergency", status: "active" },
    { id: "route-2", fromCity: "Amsterdam", toCity: "Niamey", fromLat: 52.3676, fromLng: 4.9041, toLat: 13.5137, toLng: 2.1098, surplusAmount: 4100, shortageAmount: 6200, recommendedQuantity: 3500, transportMode: "air", estimatedTime: 6, carbonCost: 8900, priority: "emergency", status: "active" },
    { id: "route-3", fromCity: "Paris", toCity: "Lagos", fromLat: 48.8566, fromLng: 2.3522, toLat: 6.5244, toLng: 3.3792, surplusAmount: 3200, shortageAmount: 3100, recommendedQuantity: 2800, transportMode: "ship", estimatedTime: 96, carbonCost: 2100, priority: "high", status: "active" },
    { id: "route-4", fromCity: "London", toCity: "Addis Ababa", fromLat: 51.5074, fromLng: -0.1278, toLat: 9.1450, toLng: 40.4897, surplusAmount: 1800, shortageAmount: 7800, recommendedQuantity: 1600, transportMode: "air", estimatedTime: 8, carbonCost: 5400, priority: "emergency", status: "active" },
    { id: "route-5", fromCity: "Beijing", toCity: "Mumbai", fromLat: 39.9042, fromLng: 116.4074, toLat: 19.0760, toLng: 72.8777, surplusAmount: 5800, shortageAmount: 2800, recommendedQuantity: 2000, transportMode: "ship", estimatedTime: 72, carbonCost: 1800, priority: "high", status: "recommended" },
    { id: "route-6", fromCity: "New York", toCity: "Tokyo", fromLat: 40.7128, fromLng: -74.0060, toLat: 35.6762, toLng: 139.6503, surplusAmount: 2400, shortageAmount: 1200, recommendedQuantity: 1000, transportMode: "ship", estimatedTime: 336, carbonCost: 4200, priority: "medium", status: "recommended" },
  ]);

  // Marketplace listings
  const in3h = new Date(now.getTime() + 3*3600*1000).toISOString();
  const in7h = new Date(now.getTime() + 7*3600*1000).toISOString();
  const in24h = new Date(now.getTime() + 24*3600*1000).toISOString();
  const in48h = new Date(now.getTime() + 48*3600*1000).toISOString();
  await db.insert(marketplaceListingsTable).values([
    { id: "ml-1", foodItem: "Mixed Vegetable Box", vendorName: "La Brasserie du Marché", vendorType: "restaurant", quantity: 15, unit: "kg", originalPrice: 4.50, discountedPrice: 0.90, discountPercent: 80, expiryTime: in3h, pickupLocation: "12 Rue de Rivoli, Paris", city: "Paris", category: "Vegetables", status: "available" },
    { id: "ml-2", foodItem: "Artisan Bread Loaves", vendorName: "Borough Market Bakery", vendorType: "supermarket", quantity: 30, unit: "loaves", originalPrice: 3.20, discountedPrice: 1.60, discountPercent: 50, expiryTime: in7h, pickupLocation: "Borough Market, London", city: "London", category: "Bakery", status: "available" },
    { id: "ml-3", foodItem: "Fresh Salmon Portions", vendorName: "Nordic Seafood Co", vendorType: "supermarket", quantity: 20, unit: "kg", originalPrice: 22.00, discountedPrice: 15.40, discountPercent: 30, expiryTime: in24h, pickupLocation: "Central Market, Amsterdam", city: "Amsterdam", category: "Seafood", status: "available" },
    { id: "ml-4", foodItem: "Organic Tomatoes", vendorName: "Green Valley Farm", vendorType: "farm", quantity: 100, unit: "kg", originalPrice: 2.80, discountedPrice: 2.52, discountPercent: 10, expiryTime: in48h, pickupLocation: "Highway 101 Farm Stand, California", city: "New York", category: "Vegetables", status: "available" },
    { id: "ml-5", foodItem: "Restaurant Buffet Surplus", vendorName: "Azure Grand Hotel", vendorType: "restaurant", quantity: 50, unit: "meals", originalPrice: 28.00, discountedPrice: 5.60, discountPercent: 80, expiryTime: in3h, pickupLocation: "5 Avenue Montaigne, Paris", city: "Paris", category: "Prepared Food", status: "available" },
    { id: "ml-6", foodItem: "Dairy Pack (Milk & Cheese)", vendorName: "Alpine Dairy Products", vendorType: "supermarket", quantity: 80, unit: "packs", originalPrice: 6.50, discountedPrice: 3.25, discountPercent: 50, expiryTime: in7h, pickupLocation: "Supermarkt Plus, Amsterdam", city: "Amsterdam", category: "Dairy", status: "available" },
    { id: "ml-7", foodItem: "Seasonal Fruit Crate", vendorName: "Tokyo Fresh Market", vendorType: "supermarket", quantity: 25, unit: "kg", originalPrice: 8.00, discountedPrice: 5.60, discountPercent: 30, expiryTime: in24h, pickupLocation: "Tsukiji Market District, Tokyo", city: "Tokyo", category: "Fruits", status: "available" },
    { id: "ml-8", foodItem: "Emergency Rice Supplies", vendorName: "WFP Distribution Hub", vendorType: "ngo", quantity: 5000, unit: "kg", originalPrice: 1.20, discountedPrice: 1.08, discountPercent: 10, expiryTime: in48h, pickupLocation: "WFP Warehouse, Nairobi", city: "Mumbai", category: "Grain", status: "available" },
  ]);

  // Food kiosks
  await db.insert(foodKiosksTable).values([
    { id: "kiosk-1", name: "Central Park SmartHub", city: "New York", address: "Central Park West, New York, NY", lat: 40.7812, lng: -73.9665, status: "active", availableMeals: 48, operatingHours: "06:00-22:00", lastRestocked: new Date(now.getTime() - 3*3600*1000).toISOString() },
    { id: "kiosk-2", name: "London Bridge FoodKiosk", city: "London", address: "London Bridge Station, London", lat: 51.5074, lng: -0.0876, status: "active", availableMeals: 32, operatingHours: "05:30-23:00", lastRestocked: new Date(now.getTime() - 5*3600*1000).toISOString() },
    { id: "kiosk-3", name: "Shibuya Crossing Hub", city: "Tokyo", address: "Shibuya Crossing, Tokyo", lat: 35.6598, lng: 139.7006, status: "low_stock", availableMeals: 8, operatingHours: "24/7", lastRestocked: new Date(now.getTime() - 12*3600*1000).toISOString() },
    { id: "kiosk-4", name: "Montparnasse FoodGrid", city: "Paris", address: "Gare Montparnasse, Paris", lat: 48.8421, lng: 2.3218, status: "active", availableMeals: 55, operatingHours: "06:00-22:00", lastRestocked: new Date(now.getTime() - 2*3600*1000).toISOString() },
    { id: "kiosk-5", name: "Amsterdam Centraal Hub", city: "Amsterdam", address: "Amsterdam Centraal Station", lat: 52.3791, lng: 4.9003, status: "active", availableMeals: 41, operatingHours: "06:00-00:00", lastRestocked: new Date(now.getTime() - 4*3600*1000).toISOString() },
    { id: "kiosk-6", name: "Cidade Alta Emergency Kiosk", city: "São Paulo", address: "Praça da Sé, São Paulo", lat: -23.5475, lng: -46.6361, status: "active", availableMeals: 67, operatingHours: "08:00-20:00", lastRestocked: new Date(now.getTime() - 1*3600*1000).toISOString() },
  ]);

  // Kiosk items
  await db.insert(kioskItemsTable).values([
    { id: "ki-1", kioskId: "kiosk-1", mealName: "Grain Bowl with Veggies", description: "Brown rice, roasted vegetables, tahini sauce", quantity: 15, price: 4.99, category: "Hot Meal", expiryTime: in7h, calories: 520 },
    { id: "ki-2", kioskId: "kiosk-1", mealName: "Protein Wrap", description: "Whole wheat wrap with legumes, greens, hummus", quantity: 20, price: 3.49, category: "Sandwich", expiryTime: in7h, calories: 380 },
    { id: "ki-3", kioskId: "kiosk-1", mealName: "Seasonal Fruit Pack", description: "Mix of seasonal fruits, sustainably sourced", quantity: 13, price: 2.99, category: "Snack", expiryTime: in24h, calories: 180 },
    { id: "ki-4", kioskId: "kiosk-2", mealName: "Classic Fish & Chips", description: "Sustainable haddock, baked chips, mushy peas", quantity: 12, price: 5.99, category: "Hot Meal", expiryTime: in7h, calories: 650 },
    { id: "ki-5", kioskId: "kiosk-2", mealName: "Veggie Soup", description: "Seasonal vegetable soup with crusty bread", quantity: 8, price: 3.99, category: "Hot Meal", expiryTime: in7h, calories: 290 },
    { id: "ki-6", kioskId: "kiosk-3", mealName: "Onigiri Set", description: "Traditional rice balls, pickled vegetables", quantity: 5, price: 2.50, category: "Snack", expiryTime: in3h, calories: 320 },
    { id: "ki-7", kioskId: "kiosk-4", mealName: "Croque-Monsieur Sandwich", description: "Ham and cheese grilled sandwich", quantity: 18, price: 4.50, category: "Sandwich", expiryTime: in7h, calories: 430 },
    { id: "ki-8", kioskId: "kiosk-4", mealName: "Ratatouille Box", description: "Classic Provençal vegetable stew", quantity: 22, price: 5.50, category: "Hot Meal", expiryTime: in7h, calories: 280 },
  ]);

  // Disaster events
  await db.insert(disasterEventsTable).values([
    { id: "dis-1", name: "East Africa Drought Crisis", type: "drought", region: "Horn of Africa", country: "Somalia", lat: 5.1521, lng: 46.1996, severity: "critical", affectedPopulation: 8200000, startDate: "2026-01-15", status: "active", emergencyModeActive: true, foodRequiredTons: 45000 },
    { id: "dis-2", name: "Bangladesh Coastal Flooding", type: "flood", region: "Bay of Bengal Coast", country: "Bangladesh", lat: 22.3569, lng: 91.7832, severity: "high", affectedPopulation: 3500000, startDate: "2026-02-20", status: "active", emergencyModeActive: true, foodRequiredTons: 18000 },
    { id: "dis-3", name: "Syria Conflict Zone", type: "conflict", region: "Northern Syria", country: "Syria", lat: 36.2021, lng: 37.1343, severity: "critical", affectedPopulation: 4100000, startDate: "2026-01-01", status: "active", emergencyModeActive: true, foodRequiredTons: 32000 },
    { id: "dis-4", name: "Sahel Desertification", type: "drought", region: "Sahel Zone", country: "Niger", lat: 13.5137, lng: 2.1098, severity: "high", affectedPopulation: 2800000, startDate: "2026-02-01", status: "monitoring", emergencyModeActive: false, foodRequiredTons: 22000 },
    { id: "dis-5", name: "Haiti Hurricane Aftermath", type: "other", region: "Southern Haiti", country: "Haiti", lat: 18.5444, lng: -72.3389, severity: "medium", affectedPopulation: 1200000, startDate: "2026-03-01", status: "monitoring", emergencyModeActive: false, foodRequiredTons: 8500 },
  ]);

  // Emergency routes
  await db.insert(emergencyRoutesTable).values([
    { id: "er-1", disasterId: "dis-1", fromLocation: "Nairobi WFP Hub", toDisasterZone: "Mogadishu", fromLat: -1.2921, fromLng: 36.8219, toLat: 2.0469, toLng: 45.3182, quantity: 15000, transportMode: "truck", eta: new Date(now.getTime() + 24*3600*1000).toISOString(), status: "in_transit" },
    { id: "er-2", disasterId: "dis-1", fromLocation: "Dubai Food Reserve", toDisasterZone: "Somalia Coast", fromLat: 25.2048, fromLng: 55.2708, toLat: 11.2773, toLng: 49.1428, quantity: 20000, transportMode: "ship", eta: new Date(now.getTime() + 72*3600*1000).toISOString(), status: "dispatched" },
    { id: "er-3", disasterId: "dis-2", fromLocation: "Dhaka National Reserve", toDisasterZone: "Chittagong Flood Zone", fromLat: 23.8103, fromLng: 90.4125, toLat: 22.3569, toLng: 91.7832, quantity: 8000, transportMode: "helicopter", eta: new Date(now.getTime() + 6*3600*1000).toISOString(), status: "in_transit" },
    { id: "er-4", disasterId: "dis-3", fromLocation: "Ankara Emergency Hub", toDisasterZone: "Aleppo Region", fromLat: 39.9334, fromLng: 32.8597, toLat: 36.2021, toLng: 37.1343, quantity: 12000, transportMode: "truck", eta: new Date(now.getTime() + 48*3600*1000).toISOString(), status: "dispatched" },
  ]);

  // Food hubs
  await db.insert(foodHubsTable).values([
    { id: "hub-1", name: "Amsterdam Global Hub", city: "Amsterdam", country: "Netherlands", lat: 52.3676, lng: 4.9041, storageCapacity: 50000, currentStock: 42000, status: "operational", managedBy: "WFP Europe", redistributionRoutes: 12, emergencySupplyDays: 45 },
    { id: "hub-2", name: "Dubai Middle East Reserve", city: "Dubai", country: "UAE", lat: 25.2048, lng: 55.2708, storageCapacity: 75000, currentStock: 68000, status: "at_capacity", managedBy: "UNHCR Gulf", redistributionRoutes: 18, emergencySupplyDays: 60 },
    { id: "hub-3", name: "Nairobi Africa Hub", city: "Nairobi", country: "Kenya", lat: -1.2921, lng: 36.8219, storageCapacity: 35000, currentStock: 18000, status: "operational", managedBy: "WFP East Africa", redistributionRoutes: 22, emergencySupplyDays: 28 },
    { id: "hub-4", name: "Singapore Asia Pacific Center", city: "Singapore", country: "Singapore", lat: 1.3521, lng: 103.8198, storageCapacity: 60000, currentStock: 51000, status: "operational", managedBy: "FAO Asia Pacific", redistributionRoutes: 15, emergencySupplyDays: 52 },
    { id: "hub-5", name: "São Paulo South America Hub", city: "São Paulo", country: "Brazil", lat: -23.5505, lng: -46.6333, storageCapacity: 40000, currentStock: 35000, status: "operational", managedBy: "WFP Americas", redistributionRoutes: 9, emergencySupplyDays: 38 },
    { id: "hub-6", name: "New York Emergency Reserve", city: "New York", country: "United States", lat: 40.7128, lng: -74.0060, storageCapacity: 55000, currentStock: 12000, status: "emergency_mode", managedBy: "FEMA Food Division", redistributionRoutes: 8, emergencySupplyDays: 14 },
    { id: "hub-7", name: "Addis Ababa Response Hub", city: "Addis Ababa", country: "Ethiopia", lat: 9.1450, lng: 40.4897, storageCapacity: 30000, currentStock: 5800, status: "emergency_mode", managedBy: "African Union Relief", redistributionRoutes: 14, emergencySupplyDays: 8 },
  ]);

  // Negotiation sessions
  const rounds1 = [
    { round: 1, farmerOffer: 4.80, buyerOffer: 3.20, gap: 1.60, timestamp: new Date(now.getTime() - 60*60000).toISOString() },
    { round: 2, farmerOffer: 4.24, buyerOffer: 3.64, gap: 0.60, timestamp: new Date(now.getTime() - 45*60000).toISOString() },
    { round: 3, farmerOffer: 3.97, buyerOffer: 3.84, gap: 0.13, timestamp: new Date(now.getTime() - 30*60000).toISOString() },
    { round: 4, farmerOffer: 3.92, buyerOffer: 3.90, gap: 0.02, timestamp: new Date(now.getTime() - 15*60000).toISOString() },
    { round: 5, farmerOffer: 3.91, buyerOffer: 3.91, gap: 0.00, timestamp: new Date(now.getTime() - 5*60000).toISOString() },
  ];
  await db.insert(negotiationSessionsTable).values([
    { id: "neg-1", foodItem: "Organic Wheat", farmerAI: "FarmerBot-Alpha", buyerAI: "BuyerBot-EU", initialFarmerPrice: 4.00, initialBuyerPrice: 3.50, agreedPrice: 3.91, rounds: 5, outcome: "agreed", negotiationHistory: rounds1, completedAt: new Date(now.getTime() - 5*60000).toISOString() },
    { id: "neg-2", foodItem: "Coffee Arabica", farmerAI: "FarmerBot-Kenya", buyerAI: "BuyerBot-Asia", initialFarmerPrice: 12.00, initialBuyerPrice: 8.50, agreedPrice: 10.25, rounds: 4, outcome: "agreed", negotiationHistory: rounds1.slice(0, 4).map(r => ({ ...r, farmerOffer: r.farmerOffer * 2.5, buyerOffer: r.buyerOffer * 2.5, gap: r.gap * 2.5 })), completedAt: new Date(now.getTime() - 2*3600*1000).toISOString() },
    { id: "neg-3", foodItem: "Rice Basmati Premium", farmerAI: "FarmerBot-India", buyerAI: "BuyerBot-Americas", initialFarmerPrice: 2.20, initialBuyerPrice: 1.40, agreedPrice: 0, rounds: 3, outcome: "in_progress", negotiationHistory: rounds1.slice(0, 3).map(r => ({ ...r, farmerOffer: r.farmerOffer * 0.5, buyerOffer: r.buyerOffer * 0.4, gap: r.gap * 0.7 })), completedAt: null },
  ]);

  // Food alerts
  await db.insert(foodAlertsTable).values([
    { id: "fa-1", title: "Critical: Crop Failure Imminent", message: "Horn of Africa facing severe crop failure within 2 weeks. 8.2M people at risk.", severity: "critical", region: "Horn of Africa", timestamp: now, type: "crop_failure" },
    { id: "fa-2", title: "Emergency Route Activated", message: "Emergency food corridor activated from Amsterdam to Niamey. 3,500 tons en route.", severity: "warning", region: "Niger", timestamp: new Date(now.getTime() - 30*60000), type: "route_update" },
    { id: "fa-3", title: "Surplus Detected: Beijing", message: "5,800 ton food surplus available in Beijing for redistribution.", severity: "info", region: "China", timestamp: new Date(now.getTime() - 2*3600000), type: "surplus" },
    { id: "fa-4", title: "Drought Risk Elevated", message: "Sahel Belt drought risk increased to 92%. Preemptive distribution recommended.", severity: "warning", region: "Sahel", timestamp: new Date(now.getTime() - 4*3600000), type: "disaster" },
    { id: "fa-5", title: "Food Shortage Alert: Mumbai", message: "Mumbai reporting 2,800 ton shortage. Routing from Beijing initiated.", severity: "warning", region: "India", timestamp: new Date(now.getTime() - 6*3600000), type: "shortage" },
    { id: "fa-6", title: "Flood Warning: Mekong Delta", message: "Severe flooding could destroy 28% of Vietnam rice crop. Alert level: High.", severity: "critical", region: "Vietnam", timestamp: new Date(now.getTime() - 8*3600000), type: "crop_failure" },
  ]);

  console.log("✅ FoodGrid AI seed data complete!");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
