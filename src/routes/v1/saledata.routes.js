import express from "express"
import saledataControllers from "../../controllers/saledata.controllers.js"

const router = express.Router()

router.post("/create", saledataControllers.createNodes)
router.get("/read/:id", saledataControllers.readNodes)
router.put("/update/:id", saledataControllers.updateNodes)
router.delete("/delete/:id", saledataControllers.deleteNodes)

export default router;

