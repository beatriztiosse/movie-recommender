import * as tf from '@tensorflow/tfjs'
import { getMovieById } from './movie.service'

const WEIGHTS = {
  genres: 0.35,
  imdbRating: 0.2,
  metaScore: 0.15,
  director: 0.1,
  year: 0.1,
  stars: 0.05,
  age: 0.05
}

function normalize(value, min, max) {
  return (value - min) / ((max - min) || 1)
}

function oneHotWeighted(index, length, weight) {
  if (index === undefined || index === null || index < 0) {
    return tf.zeros([length])
  }

  return tf.oneHot(index, length).cast('float32').mul(weight)
}

export function makeTrainingContext(users, movies) {
  const ages = [...new Set(users.map(user => user.age))]
  const years = [...new Set(movies.map(movie => movie.year))]
  const genres = [...new Set(movies.flatMap(movie => movie.genres))]
  const stars = [...new Set(movies.flatMap(movie => movie.stars))]
  const metaScores = [...new Set(movies.map(movie => movie.metaScore))]
  const directors = [...new Set(movies.map(movie => movie.director))]
  const imdbRatings = [...new Set(movies.map(movie => movie.imdbRating))]

  const minAge = Math.min(...ages)
  const maxAge = Math.max(...ages)
  const minYear = Math.min(...years)
  const maxYear = Math.max(...years)
  const minMetaScore = Math.min(...metaScores)
  const maxMetaScore = Math.max(...metaScores)
  const minImdbRating = Math.min(...imdbRatings)
  const maxImdbRating = Math.max(...imdbRatings)

  const genresIndex = Object.fromEntries(
    genres.map((genre, index) => [genre, index])
  )
  const starsIndex = Object.fromEntries(
    stars.map((star, index) => [star, index])
  )
  const directorsIndex = Object.fromEntries(
    directors.map((director, index) => [director, index])
  )

  const midAge = (minAge + maxAge) / 2
  const ageSums = {}
  const ageCounts = {}

  users.forEach(user => {
    user.watchedMovies.forEach(movieId => {
      const movie = getMovieById(movieId)

      if (!movie) return

      ageSums[movie.title] = (ageSums[movie.title] || 0) + user.age
      ageCounts[movie.title] = (ageCounts[movie.title] || 0) + 1
    })
  })

  const movieAvgAgeNorm = Object.fromEntries(
    movies.map(movie => {
      const avg = ageCounts[movie.title]
        ? ageSums[movie.title] / ageCounts[movie.title]
        : midAge

      return [movie.title, normalize(avg, minAge, maxAge)]
    })
  )

  return {
    users,
    movies,
    genresIndex,
    starsIndex,
    directorsIndex,
    minAge,
    maxAge,
    minYear,
    maxYear,
    minMetaScore,
    maxMetaScore,
    minImdbRating,
    maxImdbRating,
    numMovies: movies.length,
    numGenres: genres.length,
    numStars: stars.length,
    numDirectors: directors.length,
    dimensions: 4 + genres.length + stars.length + directors.length,
    movieAvgAgeNorm
  }
}

export function encodeMovie(movie, context) {
  const year = tf.tensor1d([
    normalize(movie.year, context.minYear, context.maxYear) * WEIGHTS.year
  ])

  const metaScore = tf.tensor1d([
    normalize(movie.metaScore, context.minMetaScore, context.maxMetaScore) *
      WEIGHTS.metaScore
  ])

  const imdbRating = tf.tensor1d([
    normalize(movie.imdbRating, context.minImdbRating, context.maxImdbRating) *
      WEIGHTS.imdbRating
  ])

  const age = tf.tensor1d([
    (context.movieAvgAgeNorm[movie.title] ?? 0.5) * WEIGHTS.age
  ])

  const genreVectors = movie.genres
    .map(genre => context.genresIndex[genre])
    .filter(index => index !== undefined && index !== null)
    .map(index => oneHotWeighted(index, context.numGenres, WEIGHTS.genres))

  const genresTensor =
    genreVectors.length > 0
      ? tf.addN(genreVectors)
      : tf.zeros([context.numGenres])

  const directorIndex = context.directorsIndex[movie.director]
  const director =
    directorIndex !== undefined && directorIndex !== null
      ? oneHotWeighted(directorIndex, context.numDirectors, WEIGHTS.director)
      : tf.zeros([context.numDirectors])

  const starVectors = movie.stars
    .map(star => context.starsIndex[star])
    .filter(index => index !== undefined && index !== null)
    .map(index => oneHotWeighted(index, context.numStars, WEIGHTS.stars))

  const starsTensor =
    starVectors.length > 0
      ? tf.addN(starVectors)
      : tf.zeros([context.numStars])

  return tf.concat1d([
    year,
    metaScore,
    imdbRating,
    age,
    genresTensor,
    director,
    starsTensor
  ])
}

export function encodeUser(user, context) {
  const watchedMovieTensors = user.watchedMovies
    .map(movieId => getMovieById(movieId))
    .filter(Boolean)
    .map(movie => encodeMovie(movie, context))

  if (!watchedMovieTensors.length) {
    return tf
      .concat1d([
        tf.zeros([1]), 
        tf.zeros([1]), 
        tf.zeros([1]), 
        tf.tensor1d([
          normalize(user.age, context.minAge, context.maxAge) * WEIGHTS.age
        ]), // age
        tf.zeros([context.numGenres]),
        tf.zeros([context.numDirectors]),
        tf.zeros([context.numStars])
      ])
      .reshape([1, context.dimensions])
  }

  return tf.stack(watchedMovieTensors).mean(0).reshape([1, context.dimensions])
}

export function buildMovieVectors(movies, context) {
  return movies.map(movie => ({
    title: movie.title,
    meta: { ...movie },
    vector: encodeMovie(movie, context).dataSync()
  }))
}

export function createTrainingData(context) {
  const inputs = []
  const labels = []

  context.users
    .filter(user => user.watchedMovies.length)
    .forEach(user => {
      const userVector = encodeUser(user, context).dataSync()

      context.movieVectors.forEach(movie => {
        const movieVector = movie.vector
        const label = user.watchedMovies.some(
          watchedId => watchedId === movie.meta.id ? 1 : 0
        )

        inputs.push([...userVector, ...movieVector])
        labels.push(label)
      })
    })

  return {
    xs: tf.tensor2d(inputs),
    ys: tf.tensor2d(labels, [labels.length, 1]),
    inputDimension: context.dimensions * 2
  }
}
