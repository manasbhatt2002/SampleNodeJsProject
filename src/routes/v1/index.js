import express from "express";
import saledataRoutes from "./saledata.routes.js";
import reportRouter from "./reports.routes.js";
const router = express.Router();

const routes = [
    {
        path: "/saleData",
        executor: saledataRoutes
    },
    {
        path: "/report",
        executor: reportRouter
    }
]

for (let route of routes) {
    router.use(route.path, route.executor);
}


export default router;