import { Router} from "express";
import reportsPControllers from "../../controllers/reports.p.controllers.js";

const router = Router();

router.get("/export-csv", reportsPControllers.reports2);
export default router;