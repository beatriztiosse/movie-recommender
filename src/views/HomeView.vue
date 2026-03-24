<template>
  <main class="home-view">
    <section class="home-view__hero">
      <div>
        <span class="home-view__eyebrow">Movie recommender system</span>
        <h1>Movie recommendation system with TensorFlow</h1>
        <p>
          At this stage, we load the movie catalog and manage user watch history.
        </p>
      </div>
    </section>

    <section class="home-view__top-grid">
      <UsersOverview
        :users="users"
        :selected-user="selectedUser"
        @select="selectUser"
      />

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
        @train="handleTrain"
      />

      <TrainingLogs :logs="trainingLogs" />
    </section>

    <MovieList
      :movies="movies"
      :loading="loading"
      :error="error"
      :selected-user="selectedUser"
      @add-movie="addMovie"
    />
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import MovieList from '../components/MovieList.vue'
import UserSelector from '../components/UserSelector.vue'
import UserHistory from '../components/UserHistory.vue'
import UsersOverview from '../components/UsersOverview.vue'
import TrainingPanel from '../components/TrainingPanel.vue'
import TrainingLogs from '../components/TrainingLogs.vue'
import { getMovies } from '../services/movie.service'
import { useUsers } from '../composables/useUsers'

const movies = ref([])
const loading = ref(false)
const error = ref('')

const trainingStatus = ref('idle')
const trainingProgress = ref(0)
const isTraining = ref(false)
const trainingLogs = ref([])

const {
  users,
  selectedUser,
  loadUsers,
  selectUser,
  addMovie,
  removeMovie
} = useUsers()

const selectedUserMovies = computed(() => {
  if (!selectedUser.value) return []

  return movies.value.filter(movie =>
    selectedUser.value.watchedMovies.includes(movie.id)
  )
})

function handleTrain() {
  if (!selectedUser.value || selectedUser.value.watchedMovies.length === 0) {
    return
  }

  trainingStatus.value = 'training'
  trainingProgress.value = 0
  isTraining.value = true
  trainingLogs.value = [
    `Starting training for ${selectedUser.value.name}...`,
    `Watched movies found: ${selectedUser.value.watchedMovies.length}`
  ]

  const steps = [20, 45, 70, 100]
  let index = 0

  const interval = setInterval(() => {
    trainingProgress.value = steps[index]

    if (steps[index] < 100) {
      trainingLogs.value = [
        ...trainingLogs.value,
        `Training progress updated to ${steps[index]}%`
      ]
    }

    if (steps[index] === 100) {
      clearInterval(interval)
      trainingStatus.value = 'trained'
      isTraining.value = false
      trainingLogs.value = [
        ...trainingLogs.value,
        'Training completed successfully.'
      ]
    }

    index += 1
  }, 500)
}

async function loadMovies() {
  try {
    loading.value = true
    error.value = ''
    movies.value = await getMovies()
  } catch (err) {
    error.value = 'Could not load the movie dataset.'
    console.error(err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadMovies()
  loadUsers()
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
    grid-template-columns: 280px 1fr 1fr;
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