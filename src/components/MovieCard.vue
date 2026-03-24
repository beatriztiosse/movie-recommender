<template>
  <article class="movie-card">
    <img
      class="movie-card__poster"
      :src="movie.posterLink"
      :alt="movie.title"
    />

    <div class="movie-card__content">
      <div class="movie-card__header">
        <h3>{{ movie.title }}</h3>
        <span class="movie-card__rating">⭐ {{ movie.imdbRating }}</span>
      </div>

      <p class="movie-card__meta">
        {{ movie.year }} • {{ movie.runtime }} min
      </p>

      <p class="movie-card__meta">
        <strong>Genres:</strong> {{ movie.genres.join(', ') }}
      </p>

      <p class="movie-card__meta">
        <strong>Director:</strong> {{ movie.director }}
      </p>

      <p class="movie-card__overview">
        {{ movie.overview }}
      </p>

      <div class="movie-card__actions">
        <button
          class="movie-card__button"
          type="button"
          :disabled="!selectedUser || isWatched"
          @click="$emit('add', movie.id)"
        >
          {{ buttonLabel }}
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  movie: {
    type: Object,
    required: true
  },
  selectedUser: {
    type: Object,
    default: null
  }
})

defineEmits(['add'])

const isWatched = computed(() => {
  if (!props.selectedUser) return false
  return props.selectedUser.watchedMovies.includes(props.movie.id)
})

const buttonLabel = computed(() => {
  if (!props.selectedUser) return 'Select a user first'
  if (isWatched.value) return 'Already added'
  return 'Add to watched'
})
</script>

<style scoped lang="scss">
@use '../styles/variables' as *;

.movie-card {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 16px;
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  padding: 16px;
  box-shadow: $shadow-card;

  &__poster {
    width: 120px;
    height: 180px;
    object-fit: cover;
    border-radius: $radius-md;
    background: #f3f4f6;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: flex-start;

    h3 {
      margin: 0;
      font-size: 1.1rem;
      color: $color-primary;
    }
  }

  &__rating {
    white-space: nowrap;
    font-size: 0.95rem;
    color: $color-text;
    font-weight: 600;
  }

  &__meta {
    margin: 0;
    color: $color-text;
    font-size: 0.95rem;
  }

  &__overview {
    margin: 0;
    color: $color-text;
    line-height: 1.5;
    font-size: 0.95rem;
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  &__actions {
    margin-top: 8px;
  }

  &__button {
    border: 0;
    border-radius: 12px;
    padding: 12px 16px;
    font-weight: 700;
    font-size: 0.95rem;
    cursor: pointer;
    background: #111827;
    color: white;
    transition: 0.2s ease;

    &:hover:not(:disabled) {
      filter: brightness(1.08);
    }

    &:disabled {
      cursor: not-allowed;
      background: #e5e7eb;
      color: #6b7280;
    }
  }
}

@media (max-width: 640px) {
  .movie-card {
    grid-template-columns: 1fr;

    &__poster {
      width: 100%;
      height: 280px;
    }

    &__header {
      flex-direction: column;
    }
  }
}
</style>
