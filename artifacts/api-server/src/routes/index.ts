import { Router, type IRouter } from "express";
import healthRouter from "./health";
import dashboardRouter from "./dashboard";
import satelliteRouter from "./satellite";
import hungerRouter from "./hunger";
import passportRouter from "./passport";
import trafficRouter from "./traffic";
import marketplaceRouter from "./marketplace";
import kiosksRouter from "./kiosks";
import twinRouter from "./twin";
import disasterRouter from "./disaster";
import climateRouter from "./climate";
import hubsRouter from "./hubs";
import negotiationRouter from "./negotiation";
import farmsRouter from "./farms";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/dashboard", dashboardRouter);
router.use("/satellite", satelliteRouter);
router.use("/hunger", hungerRouter);
router.use("/passport", passportRouter);
router.use("/traffic", trafficRouter);
router.use("/marketplace", marketplaceRouter);
router.use("/kiosks", kiosksRouter);
router.use("/twin", twinRouter);
router.use("/disaster", disasterRouter);
router.use("/climate", climateRouter);
router.use("/hubs", hubsRouter);
router.use("/negotiation", negotiationRouter);
router.use("/farms", farmsRouter);

export default router;
