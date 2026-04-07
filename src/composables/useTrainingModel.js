import { ref } from 'vue'
import { createTrainingData } from '../services/training-encoder.service'
import {
  createTrainingModel,
  trainModel
} from '../services/training-model.service'

export function useTrainingModel() {
  const trainingStatus = ref('idle')
  const trainingProgress = ref(0)
  const isTraining = ref(false)
  const trainingLogs = ref([])
  const model = ref(null)

  async function handleTrain(context) {
    try {
      if (!context) return

      trainingStatus.value = 'training'
      trainingProgress.value = 0
      isTraining.value = true
      trainingLogs.value = ['Starting training...']

      const trainData = createTrainingData(context)
      const nextModel = createTrainingModel(trainData.inputDimension)

      model.value = await trainModel(nextModel, trainData, {
        epochs: 100,
        batchSize: 32,
        shuffle: true,
        onEpochEnd: (epoch, logs) => {
          const accuracy = logs.acc ?? logs.accuracy ?? 0

          trainingLogs.value = [
            ...trainingLogs.value,
            `Epoch ${epoch + 1}: loss=${logs.loss.toFixed(4)}, accuracy=${(
              accuracy * 100
            ).toFixed(2)}%`
          ]

          trainingProgress.value = Math.round(((epoch + 1) / 100) * 100)
        }
      })

      trainingStatus.value = 'trained'
      trainingLogs.value = [
        ...trainingLogs.value,
        'Training completed successfully.'
      ]
    } catch (error) {
      trainingStatus.value = 'error'
      trainingLogs.value = [...trainingLogs.value, 'Training failed.']
      console.error(error)
    } finally {
      isTraining.value = false
    }
  }

  return {
    model,
    trainingStatus,
    trainingProgress,
    isTraining,
    trainingLogs,
    handleTrain
  }
}
