import movies from '../assets/data/movies.json'

export async function getMovies() {
  return movies
}

export function getMovieById(movieId) {
  return movies.find(movie => movie.id === movieId) || null
}
