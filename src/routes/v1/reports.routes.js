import { Router } from "express";

import reportsControllers from "../../controllers/reports.controllers.js";

const router = Router()

router.get("/fetch",reportsControllers.reports)

export default router