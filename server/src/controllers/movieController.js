const {
  fetchMovies,
  fetchMovieById,
  fetchMoviesBySearch,
} = require("../services/movieService");

async function getMovies(req, res) {
  try {
    const movies = await fetchMovies();
    res.json(movies);
  } catch (error) {
    console.error("getMovies error:", error.message);
    res.status(500).json({ error: "Failed to fetch movies" });
  }
}

async function getMovieById(req, res) {
  try {
    const { id } = req.params;
    const movie = await fetchMovieById(id);

    if (!movie) {
      return res.status(404).json({ error: "Movie not found" });
    }

    res.json(movie);
  } catch (error) {
    console.error("getMovieById error:", error.message);
    res.status(500).json({ error: "Failed to fetch movie" });
  }
}

async function searchMovies(req, res) {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ error: "Query is required" });
    }

    const movies = await fetchMoviesBySearch(query);
    res.json(movies);
  } catch (error) {
    console.error("searchMovies error:", error.message);
    res.status(500).json({ error: "Failed to search movies" });
  }
}

module.exports = {
  getMovies,
  getMovieById,
  searchMovies,
};