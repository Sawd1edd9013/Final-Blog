require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const routes = require("./routes");
const multer = require("multer");

const port = 3001;
const app = express();

app.use(express.static("../Frontend/dist"));

app.use(cookieParser());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api", routes);

app.use((err, req, res, next) => {
  if (err.message === "Only images allowed") {
    return res.status(400).send({ error: err.message });
  }
  next(err);
});

mongoose.connect(process.env.DB_CONNECTION_STRING).then(() => {
  app.listen(port, () => {
    console.log(`Server started on port ${port}`);
  });
});
