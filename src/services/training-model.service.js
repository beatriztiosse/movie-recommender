import * as tf from '@tensorflow/tfjs'

export function createTrainingModel(inputDimension) {
  const model = tf.sequential()

  model.add(
    tf.layers.dense({
      inputShape: [inputDimension],
      units: 128,
      activation: 'relu'
    })
  )

  model.add(
    tf.layers.dense({
      units: 64,
      activation: 'relu'
    })
  )

  model.add(
    tf.layers.dense({
      units: 32,
      activation: 'relu'
    })
  )

  model.add(
    tf.layers.dense({
      units: 1,
      activation: 'sigmoid'
    })
  )

  model.compile({
    optimizer: tf.train.adam(0.01),
    loss: 'binaryCrossentropy',
    metrics: ['accuracy']
  })

  return model
}

export async function trainModel(model, trainData, options = {}) {
  const {
    epochs = 100,
    batchSize = 32,
    shuffle = true,
    onEpochEnd
  } = options

  await model.fit(trainData.xs, trainData.ys, {
    epochs,
    batchSize,
    shuffle,
    callbacks: {
      onEpochEnd
    }
  })

  return model
}
