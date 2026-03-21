import express from "express";
import saledataRoutes from "./saledata.routes.js";
import reportRouter from "./reports.routes.js";
import reportpRoutes from "./reports.params.routes.js"
const router = express.Router();

const routes = [
    {
        path: "/saleData",
        executor: saledataRoutes
    },
    {
        path: "/report",
        executor: reportRouter

    },
    {
       path: "/reportParams",
       executor: reportpRoutes
    },
]

for (let route of routes) {
    router.use(route.path, route.executor);
}

export default router;

