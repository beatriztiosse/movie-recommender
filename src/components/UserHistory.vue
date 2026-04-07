<template>
  <section class="user-history">
    <div class="user-history__header">
      <div>
        <span class="user-history__eyebrow">History</span>
        <h2>Watched movies</h2>
      </div>

      <div v-if="user" class="user-history__count">
        {{ watchedMovies.length }} movies
      </div>
    </div>

    <div v-if="!user" class="user-history__empty">
      Select a user to view watched movies.
    </div>

    <div v-else-if="watchedMovies.length === 0" class="user-history__empty">
      This user has no watched movies yet.
    </div>

    <div v-else class="user-history__list">
      <article
        v-for="movie in watchedMovies"
        :key="movie.id"
        class="user-history__card"
      >
        <img
          class="user-history__poster"
          :src="movie.posterLink"
          :alt="movie.title"
        />

        <div class="user-history__content">
          <div class="user-history__top">
            <div>
              <h3>{{ movie.title }}</h3>
              <p>{{ movie.year }} • {{ movie.runtime }} min</p>
            </div>

            <button
              class="user-history__remove"
              type="button"
              @click="$emit('remove', movie.id)"
            >
              Remove
            </button>
          </div>

          <p class="user-history__genres">
            {{ movie.genres.join(' • ') }}
          </p>

          <p class="user-history__rating">
            IMDb: {{ movie.imdbRating }}
          </p>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
defineEmits(['remove'])

defineProps({
  user: {
    type: Object,
    default: null
  },
  watchedMovies: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped lang="scss">
@use '../styles/variables' as *;

.user-history {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-xl;
  padding: 24px;
  box-shadow: $shadow-card;
  display: flex;
  flex-direction: column;
  gap: 20px;

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;

    h2 {
      margin: 4px 0 0;
      color: $color-primary;
      font-size: 1.4rem;
    }
  }

  &__eyebrow {
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: $color-text-muted;
  }

  &__count {
    background: #ecfeff;
    color: #0f766e;
    border-radius: 999px;
    padding: 8px 12px;
    font-size: 0.9rem;
    font-weight: 700;
    white-space: nowrap;
  }

  &__empty {
    border: 1px dashed $color-border;
    border-radius: $radius-lg;
    padding: 20px;
    color: $color-text-muted;
    background: #f8fafc;
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    overflow-y: auto;
    max-height: 300px;
  }

  &__card {
    display: grid;
    grid-template-columns: 72px 1fr;
    gap: 14px;
    padding: 14px;
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    background: white;
  }

  &__poster {
    width: 72px;
    height: 108px;
    object-fit: cover;
    border-radius: 10px;
    background: #f3f4f6;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }

  &__top {
    display: flex;
    justify-content: space-between;
    gap: 12px;

    h3 {
      margin: 0;
      color: $color-primary;
      font-size: 1rem;
    }

    p {
      margin: 4px 0 0;
      color: $color-text-muted;
      font-size: 0.9rem;
    }
  }

  &__genres,
  &__rating {
    margin: 0;
    color: $color-text;
    font-size: 0.95rem;
  }

  &__remove {
    align-self: flex-start;
    border: 0;
    background: #fee2e2;
    color: #b91c1c;
    border-radius: 10px;
    padding: 8px 12px;
    font-weight: 700;
    cursor: pointer;
  }
}

@media (max-width: 768px) {
  .user-history {
    &__list {
      grid-template-columns: 1fr;
    }
  }
}

@media (max-width: 640px) {
  .user-history {
    &__card {
      grid-template-columns: 1fr;
    }

    &__poster {
      width: 100%;
      height: 220px;
    }

    &__top {
      flex-direction: column;
    }
  }
}
</style>
