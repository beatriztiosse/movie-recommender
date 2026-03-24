<template>
  <section class="movie-list">
    <header class="movie-list__header">
      <div>
        <h2>Movie catalog</h2>
        <p>{{ visibleMovies.length }} of {{ filteredMovies.length }} movies shown</p>
      </div>
    </header>

    <div class="movie-list__toolbar">
      <div class="movie-list__search">
        <label for="movie-search">Search movies</label>
        <input
          id="movie-search"
          v-model="searchTerm"
          type="text"
          placeholder="Search by title, genre or director"
        />
      </div>
    </div>

    <div v-if="loading" class="movie-list__state">
      Loading movies...
    </div>

    <div v-else-if="error" class="movie-list__state movie-list__state--error">
      {{ error }}
    </div>

    <div v-else-if="filteredMovies.length === 0" class="movie-list__state">
      No movies found for this search.
    </div>

    <div v-else class="movie-list__grid">
      <MovieCard
        v-for="movie in visibleMovies"
        :key="movie.id"
        :movie="movie"
        :selected-user="selectedUser"
        @add="$emit('add-movie', $event)"
      />
    </div>

    <div
      v-if="!loading && !error && visibleMovies.length < filteredMovies.length"
      class="movie-list__footer"
    >
      <button
        class="movie-list__load-more"
        type="button"
        @click="loadMore"
      >
        Load more
      </button>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import MovieCard from './MovieCard.vue'

defineEmits(['add-movie'])

const props = defineProps({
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
  },
  selectedUser: {
    type: Object,
    default: null
  }
})

const searchTerm = ref('')
const pageSize = 20
const visibleCount = ref(pageSize)

const filteredMovies = computed(() => {
  const term = searchTerm.value.trim().toLowerCase()

  if (!term) return props.movies

  return props.movies.filter(movie => {
    const title = movie.title?.toLowerCase() || ''
    const director = movie.director?.toLowerCase() || ''
    const genres = movie.genres?.join(' ').toLowerCase() || ''

    return (
      title.includes(term) ||
      director.includes(term) ||
      genres.includes(term)
    )
  })
})

const visibleMovies = computed(() => {
  return filteredMovies.value.slice(0, visibleCount.value)
})

function loadMore() {
  visibleCount.value += pageSize
}

watch(searchTerm, () => {
  visibleCount.value = pageSize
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

  &__toolbar {
    display: flex;
    gap: 16px;
    align-items: end;
  }

  &__search {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 8px;

    label {
      font-size: 0.95rem;
      color: $color-text;
      font-weight: 600;
    }

    input {
      width: 100%;
      padding: 14px 16px;
      border: 1px solid $color-border;
      border-radius: $radius-md;
      background: white;
      font-size: 1rem;
      color: $color-primary;
      outline: none;

      &:focus {
        border-color: #818cf8;
        box-shadow: 0 0 0 4px rgba(129, 140, 248, 0.15);
      }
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

  &__footer {
    display: flex;
    justify-content: center;
  }

  &__load-more {
    border: 0;
    border-radius: 12px;
    padding: 12px 18px;
    font-weight: 700;
    font-size: 0.95rem;
    cursor: pointer;
    background: $color-primary;
    color: white;
    transition: 0.2s ease;

    &:hover {
      filter: brightness(1.08);
    }
  }
}
</style>
