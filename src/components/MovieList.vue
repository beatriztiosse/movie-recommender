<template>
  <section class="movie-list">
    <header class="movie-list__header">
      <div>
        <h2>Movie catalog</h2>
        <p>{{ movies.length }} movies loaded</p>
      </div>
    </header>

    <div v-if="loading" class="movie-list__state">
      Loading movies...
    </div>

    <div v-else-if="error" class="movie-list__state movie-list__state--error">
      {{ error }}
    </div>

    <div v-else class="movie-list__grid">
      <MovieCard
        v-for="movie in movies"
        :key="movie.id"
        :movie="movie"
      />
    </div>
  </section>
</template>

<script setup>
import MovieCard from './MovieCard.vue'

defineProps({
  movies: {
    type: Array,
    default: () => []
  },
  loading: {
    type: Boolean,
    default: false
  },
  error: {
    type: String,
    default: ''
  }
})
</script>

<style scoped lang="scss">
@use '../styles/variables' as *;

.movie-list {
  display: flex;
  flex-direction: column;
  gap: 20px;

  &__header {
    h2 {
      margin: 0;
      font-size: 1.5rem;
      color: $color-primary;
    }

    p {
      margin: 6px 0 0;
      color: $color-text-muted;
    }
  }

  &__grid {
    display: grid;
    gap: 16px;
  }

  &__state {
    background: $color-surface;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    padding: 24px;
    color: $color-text;

    &--error {
      color: $color-danger;
      border-color: $color-danger-border;
      background: $color-danger-bg;
    }
  }
}
</style>
