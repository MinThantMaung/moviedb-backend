const express = require("express");
const cors = require("cors");
const movieRoutes = require("./routes/movieRoutes");

const app = express();

app.use((req, res, next) => {
  console.log("HIT:", req.method, req.url);
  next();
});


app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

app.use("/movies", movieRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Movie API is running" });
});

module.exports = app;