<template>
  <section class="user-selector">
    <div class="user-selector__header">
      <div>
        <span class="user-selector__eyebrow">User</span>
        <h2>Select a profile</h2>
      </div>

      <div v-if="selectedUser" class="user-selector__badge">
        {{ selectedUser.watchedMovies.length }} watched
      </div>
    </div>

    <label class="user-selector__label" for="user-select">
      Choose a user
    </label>

    <select
      id="user-select"
      class="user-selector__select"
      :value="selectedUser?.id || ''"
      @change="handleSelect"
    >
      <option value="">Choose a user</option>

      <option
        v-for="user in users"
        :key="user.id"
        :value="user.id"
      >
        {{ user.name }}
      </option>
    </select>

    <div v-if="selectedUser" class="user-selector__summary">
      <p><strong>Name:</strong> {{ selectedUser.name }}</p>
      <p><strong>Watched movies:</strong> {{ selectedUser.watchedMovies.length }}</p>
    </div>
  </section>
</template>

<script setup>
const props = defineProps({
  users: {
    type: Array,
    default: () => []
  },
  selectedUser: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['select'])

function handleSelect(event) {
  const id = Number(event.target.value)
  const user = props.users.find(item => item.id === id) || null
  emit('select', user)
}
</script>

<style scoped lang="scss">
@use '../styles/variables' as *;

.user-selector {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-xl;
  padding: 24px;
  box-shadow: $shadow-card;
  display: flex;
  flex-direction: column;
  gap: 16px;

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

  &__badge {
    background: #eef2ff;
    color: #3730a3;
    border-radius: 999px;
    padding: 8px 12px;
    font-size: 0.9rem;
    font-weight: 700;
    white-space: nowrap;
  }

  &__label {
    font-size: 0.95rem;
    color: $color-text;
    font-weight: 600;
  }

  &__select {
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

  &__summary {
    display: grid;
    gap: 8px;
    padding: 16px;
    border-radius: $radius-lg;
    background: #f8fafc;
    border: 1px solid $color-border;

    p {
      margin: 0;
      color: $color-text;
    }
  }
}
</style>
