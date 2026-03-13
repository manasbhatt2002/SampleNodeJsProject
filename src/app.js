//starting point of my application
const express = require("express");
const app = express();

app.use(express.json());

app.use("/", (req, res, next) => {
    console.log("");
});


module.exports = app;