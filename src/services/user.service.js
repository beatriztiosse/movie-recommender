import usersMock from '../assets/data/users.json'

const STORAGE_KEY = 'movie-users'

function loadFromStorage() {
  const data = sessionStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : null
}

function saveToStorage(users) {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

export function getUsers() {
  let users = loadFromStorage()

  if (!users) {
    users = usersMock
    saveToStorage(users)
  }

  return users
}

export function addMovieToUser(userId, movieId) {
  const users = getUsers()

  const updated = users.map(user => {
    if (user.id !== userId) return user

    if (!user.watchedMovies.includes(movieId)) {
      user.watchedMovies.push(movieId)
    }

    return user
  })

  saveToStorage(updated)
}

export function removeMovieFromUser(userId, movieId) {
  const users = getUsers()

  const updated = users.map(user => {
    if (user.id !== userId) return user

    user.watchedMovies = user.watchedMovies.filter(id => id !== movieId)
    return user
  })

  saveToStorage(updated)
}
