<template>
  <section class="users-overview">
    <div class="users-overview__header">
      <div>
        <span class="users-overview__eyebrow">Users</span>
        <h2>Users overview</h2>
      </div>

      <div class="users-overview__total">
        {{ users.length }} users
      </div>
    </div>

    <div class="users-overview__grid">
      <article
        v-for="user in users"
        :key="user.id"
        class="users-overview__card"
        :class="{
          'users-overview__card--active':
            selectedUser?.id === user.id
        }"
        @click="$emit('select', user)"
      >
        <div class="users-overview__card-top">
          <h3>{{ user.name }}</h3>

          <span class="users-overview__badge">
            {{ user.watchedMovies.length }}
          </span>
        </div>

        <p class="users-overview__label">
          watched movies
        </p>

        <div
          class="users-overview__bar"
          :style="{
            width: getProgress(user.watchedMovies.length) + '%'
          }"
        />
      </article>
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

defineEmits(['select'])

function getProgress(value) {
  const max = Math.max(
    ...props.users.map(u => u.watchedMovies.length),
    1
  )

  return (value / max) * 100
}
</script>

<style scoped lang="scss">
@use '../styles/variables' as *;

.users-overview {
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
    justify-content: space-between;
    align-items: flex-start;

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

  &__total {
    background: #eef2ff;
    color: #3730a3;
    border-radius: 999px;
    padding: 8px 12px;
    font-weight: 700;
    font-size: 0.9rem;
  }

  &__grid {
    display: grid;
    gap: 12px;
  }

  &__card {
    border: 1px solid $color-border;
    border-radius: $radius-lg;
    padding: 14px;
    background: white;
    cursor: pointer;
    transition: 0.2s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: $shadow-card;
    }

    &--active {
      border-color: #6366f1;
      background: #eef2ff;
    }
  }

  &__card-top {
    display: flex;
    justify-content: space-between;
    align-items: center;

    h3 {
      margin: 0;
      font-size: 1rem;
      color: $color-primary;
    }
  }

  &__badge {
    background: #111827;
    color: white;
    border-radius: 999px;
    padding: 4px 10px;
    font-size: 0.8rem;
    font-weight: 700;
  }

  &__label {
    margin: 6px 0;
    font-size: 0.85rem;
    color: $color-text-muted;
  }

  &__bar {
    height: 6px;
    border-radius: 999px;
    background: #6366f1;
    transition: width 0.3s ease;
  }
}
</style>
