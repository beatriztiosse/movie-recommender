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
    </div>
  </article>
</template>

<script setup>
defineProps({
  movie: {
    type: Object,
    required: true
  }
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
}
</style>
