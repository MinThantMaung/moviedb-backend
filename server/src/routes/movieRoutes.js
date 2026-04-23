const express = require("express");
const {
  getMovies,
  getMovieById,
  searchMovies,
} = require("../controllers/movieController");

const router = express.Router();

router.get("/", getMovies);
router.get("/search", searchMovies);
router.get("/:id", getMovieById);

module.exports = router;