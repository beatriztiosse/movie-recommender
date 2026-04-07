import { ref } from 'vue'
import { getMovies } from '../services/movie.service'

const movies = ref([])
const loading = ref(false)
const error = ref('')

export function useMovies() {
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

  return {
    movies,
    loading,
    error,
    loadMovies
  }
}
