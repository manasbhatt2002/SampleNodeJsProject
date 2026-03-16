//starting point of my application
import express from "express";

const app = express();
import dotenv from "dotenv";
import v1Routes from "./routes/index.js";
dotenv.config()

app.use(express.json());


app.get("/", async (req, res, next) => {
    console.log("i am here");
    res.status(200).send("Working fine");
});
app.use("/sales",v1Routes)

app.use((err, req, res, next) => {
  console.log(err)

  res.status(err.statusCode || 500).json({
    success:false,
    message:err.message
  })
})

  
export default app;