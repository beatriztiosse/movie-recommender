import { ref } from 'vue'
import {
  getUsers,
  addMovieToUser,
  removeMovieFromUser
} from '../services/user.service'

const users = ref([])
const selectedUser = ref(null)

export function useUsers() {
  function loadUsers() {
    users.value = getUsers()
  }

  function selectUser(user) {
    selectedUser.value = user
  }

  function syncSelectedUser() {
    if (!selectedUser.value) return

    selectedUser.value =
      users.value.find(user => user.id === selectedUser.value.id) || null
  }

  function addMovie(movieId) {
    if (!selectedUser.value) return

    addMovieToUser(selectedUser.value.id, movieId)
    loadUsers()
    syncSelectedUser()
  }

  function removeMovie(movieId) {
    if (!selectedUser.value) return

    removeMovieFromUser(selectedUser.value.id, movieId)
    loadUsers()
    syncSelectedUser()
  }

  return {
    users,
    selectedUser,
    loadUsers,
    selectUser,
    addMovie,
    removeMovie
  }
}
