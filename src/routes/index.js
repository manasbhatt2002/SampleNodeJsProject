import express from "express";
const router = express.Router();
import v1Routes from "./v1/index.js";

const routes = [
    {
        path: "/v1",
        executor: v1Routes
    }
]

for (let route of routes) {
    router.use(route.path, route.executor);
}

export default router;