const pool = require("../config/db");

async function fetchMovies() {
  const query = `
    SELECT
      id,
      imdb_id,
      title,
      original_title,
      title_type,
      is_adult,
      release_year,
      end_year,
      runtime_minutes,
      genres,
      average_rating,
      num_votes
    FROM movies
    ORDER BY num_votes DESC NULLS LAST
    LIMIT 20
  `;

  const result = await pool.query(query);
  return result.rows;
}

async function fetchMovieById(id) {
  const query = `
    SELECT
      id,
      imdb_id,
      title,
      original_title,
      title_type,
      is_adult,
      release_year,
      end_year,
      runtime_minutes,
      genres,
      average_rating,
      num_votes
    FROM movies
    WHERE imdb_id = $1
  `;

  const result = await pool.query(query, [id]);
  return result.rows[0];
}

async function fetchMoviesBySearch(searchTerm) {
  const query = `
    SELECT
      id,
      imdb_id,
      title,
      original_title,
      title_type,
      is_adult,
      release_year,
      end_year,
      runtime_minutes,
      genres,
      average_rating,
      num_votes
    FROM movies
    WHERE title ILIKE $1
    ORDER BY num_votes DESC NULLS LAST
    LIMIT 20
  `;

  const result = await pool.query(query, [`%${searchTerm}%`]);
  return result.rows;
}

module.exports = {
  fetchMovies,
  fetchMovieById,
  fetchMoviesBySearch,
};