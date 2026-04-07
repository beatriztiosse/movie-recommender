<template>
  <main class="home-view">
    <section class="home-view__hero">
      <div>
        <span class="home-view__eyebrow">Movie recommender system</span>
        <h1>Movie recommendation system with TensorFlow</h1>
      </div>
    </section>

    <section class="home-view__top-grid">
      <UserSelector
        :users="users"
        :selected-user="selectedUser"
        @select="selectUser"
      />

      <UserHistory
        :user="selectedUser"
        :watched-movies="selectedUserMovies"
        @remove="removeMovie"
      />
    </section>

    <section class="home-view__training-grid">
      <TrainingPanel
        :selected-user="selectedUser"
        :progress="trainingProgress"
        :status="trainingStatus"
        :is-training="isTraining"
        @train="onTrain"
      />

      <TrainingLogs :logs="trainingLogs" />
    </section>

    <MovieList
      :movies="displayedMovies"
      :loading="displayedLoading"
      :error="displayedError"
      :selected-user="selectedUser"
      @add-movie="addMovie"
    />
  </main>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import MovieList from '../components/MovieList.vue'
import UserSelector from '../components/UserSelector.vue'
import UserHistory from '../components/UserHistory.vue'
import TrainingPanel from '../components/TrainingPanel.vue'
import TrainingLogs from '../components/TrainingLogs.vue'
import { useUsers } from '../composables/useUsers'
import { useMovies } from '../composables/useMovies'
import { useTrainingModel } from '../composables/useTrainingModel'
import { buildMovieVectors, makeTrainingContext } from '../services/training-encoder.service'
import { recommendMovies } from '../services/recommendation.service'

const { movies, loading, error, loadMovies } = useMovies()

const {
  users,
  selectedUser,
  loadUsers,
  selectUser,
  addMovie,
  removeMovie
} = useUsers()

const {
  model,
  trainingStatus,
  trainingProgress,
  isTraining,
  trainingLogs,
  handleTrain
} = useTrainingModel()

const recommendations = ref([])
const recommendationsLoading = ref(false)
const recommendationsError = ref(null)

const selectedUserMovies = computed(() => {
  if (!selectedUser.value) return []

  return movies.value.filter(movie =>
    selectedUser.value.watchedMovies.includes(movie.id)
  )
})

const displayedMovies = computed(() => {
  if (!selectedUser.value) return movies.value
  return recommendations.value
})

const displayedLoading = computed(() => {
  if (!selectedUser.value) return loading.value
  return recommendationsLoading.value
})

const displayedError = computed(() => {
  if (!selectedUser.value) return error.value
  return recommendationsError.value
})

const trainingContext = computed(() => {
  if (!users.value.length || !movies.value.length) {
    return null
  }

  const context = makeTrainingContext(users.value, movies.value)
  context.movieVectors = buildMovieVectors(movies.value, context)

  return context
})

async function onTrain() {
  await handleTrain(trainingContext.value)
}

async function generateRecommendations(user) {
  try {
    recommendationsLoading.value = true
    recommendationsError.value = null

    const result = recommendMovies({
      user,
      model: model.value,
      context: trainingContext.value,
      movies: movies.value,
    })

    recommendations.value = result
  } catch (err) {
    console.error(err)
    recommendationsError.value = 'Failed to generate recommendations'
    recommendations.value = []
  } finally {
    recommendationsLoading.value = false
  }
}

watch(
  [selectedUser, model],
  async ([newUser, newModel]) => {
    if (!newUser || !newModel) {
      recommendations.value = []
      recommendationsError.value = null
      return
    }

    await generateRecommendations(newUser)
  },
  { immediate: true }
)

onMounted(async () => {
  await loadMovies()
  await loadUsers()
  await onTrain()
})
</script>

<style scoped lang="scss">
@use '../styles/variables' as *;

.home-view {
  min-height: 100vh;
  background: radial-gradient(circle at top, #e0e7ff 0%, $color-bg 35%, $color-bg 100%);
  padding: 32px 20px 48px;

  &__hero {
    max-width: 1100px;
    margin: 0 auto 32px;
    background: linear-gradient(135deg, $color-primary, $color-primary-soft);
    color: white;
    border-radius: $radius-xl;
    padding: 32px;
    box-shadow: $shadow-hero;
  }

  &__eyebrow {
    display: inline-block;
    margin-bottom: 12px;
    font-size: 0.85rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #c7d2fe;
  }

  h1 {
    margin: 0;
    font-size: clamp(2rem, 5vw, 3rem);
    line-height: 1.1;
  }

  p {
    margin: 16px 0 0;
    max-width: 720px;
    color: #d1d5db;
    line-height: 1.6;
    font-size: 1rem;
  }

  &__top-grid {
    max-width: 1100px;
    margin: 0 auto 24px;
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 20px;
    align-items: start;
  }

  &__training-grid {
    max-width: 1100px;
    margin: 0 auto 24px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    align-items: start;
  }
}

:deep(.movie-list) {
  max-width: 1100px;
  margin: 0 auto;
}

@media (max-width: 960px) {
  .home-view {
    &__top-grid,
    &__training-grid {
      grid-template-columns: 1fr;
    }
  }
}
</style>
