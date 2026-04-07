import * as tf from '@tensorflow/tfjs'
import { encodeUser, encodeMovie } from './training-encoder.service'

export function recommendMovies({ user, model, context }) {
  if (!user || !model || !context) {
    return []
  }

  const userVector = encodeUser(user, context).dataSync()
  const inputs = context.movieVectors.map(({ vector }) => {
    return [...userVector, ...vector]
  })

  const inputTensor = tf.tensor2d(inputs)
  const predictions = model.predict(inputTensor)
  const scores = predictions.dataSync()
  const recommendations = context.movieVectors.map((item, index) => {
    return {
      ...item.meta,
      name: item.title,
      score: scores[index]
    }
  })

  const sortedRecommendations = recommendations.sort((a, b) => b.score - a.score)
  return sortedRecommendations
}
