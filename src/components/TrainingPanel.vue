<template>
  <section class="training-panel">
    <div class="training-panel__header">
      <div>
        <span class="training-panel__eyebrow">Model</span>
        <h2>Training panel</h2>
      </div>

      <div
        class="training-panel__status"
        :class="`training-panel__status--${statusVariant}`"
      >
        {{ statusLabel }}
      </div>
    </div>

    <div class="training-panel__content">
      <div class="training-panel__summary">
        <p>
          <strong>Selected user:</strong>
          {{ selectedUser ? selectedUser.name : 'None' }}
        </p>

        <p>
          <strong>Watched movies:</strong>
          {{ selectedUser ? selectedUser.watchedMovies.length : 0 }}
        </p>
      </div>

      <div class="training-panel__progress-block">
        <div class="training-panel__progress-header">
          <span>Training progress</span>
          <span>{{ progress }}%</span>
        </div>

        <div class="training-panel__progress-track">
          <div
            class="training-panel__progress-fill"
            :style="{ width: `${progress}%` }"
          />
        </div>
      </div>

      <button
        class="training-panel__button"
        type="button"
        :disabled="!canTrain || isTraining"
        @click="$emit('train')"
      >
        {{ buttonLabel }}
      </button>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  selectedUser: {
    type: Object,
    default: null
  },
  progress: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    default: 'idle'
  },
  isTraining: {
    type: Boolean,
    default: false
  }
})

defineEmits(['train'])

const canTrain = computed(() => {
  return props.selectedUser && props.selectedUser.watchedMovies.length > 0
})

const statusLabel = computed(() => {
  if (props.status === 'training') return 'Training'
  if (props.status === 'trained') return 'Trained'
  if (props.status === 'error') return 'Error'
  return 'Idle'
})

const statusVariant = computed(() => {
  if (props.status === 'training') return 'training'
  if (props.status === 'trained') return 'trained'
  if (props.status === 'error') return 'error'
  return 'idle'
})

const buttonLabel = computed(() => {
  if (!props.selectedUser) return 'Select a user first'
  if (props.selectedUser.watchedMovies.length === 0) return 'User has no watched movies'
  if (props.isTraining) return 'Training model...'
  return 'Train model'
})
</script>

<style scoped lang="scss">
@use '../styles/variables' as *;

.training-panel {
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

  &__status {
    border-radius: 999px;
    padding: 8px 12px;
    font-weight: 700;
    font-size: 0.9rem;
    white-space: nowrap;

    &--idle {
      background: #f3f4f6;
      color: #374151;
    }

    &--training {
      background: #fef3c7;
      color: #92400e;
    }

    &--trained {
      background: #dcfce7;
      color: #166534;
    }

    &--error {
      background: #fee2e2;
      color: #b91c1c;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  &__summary {
    display: grid;
    gap: 8px;
    padding: 16px;
    border-radius: $radius-lg;
    background: $color-bg;
    border: 1px solid $color-border;

    p {
      margin: 0;
      color: $color-text;
    }
  }

  &__progress-block {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__progress-header {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-weight: 600;
    color: $color-text;
  }

  &__progress-track {
    width: 100%;
    height: 12px;
    border-radius: 999px;
    background: $color-border;
    overflow: hidden;
  }

  &__progress-fill {
    height: 100%;
    border-radius: 999px;
    background: #6366f1;
    transition: width 0.25s ease;
  }

  &__button {
    border: 0;
    border-radius: 12px;
    padding: 12px 16px;
    font-weight: 700;
    font-size: 0.95rem;
    cursor: pointer;
    background: $color-primary;
    color: white;
    transition: 0.2s ease;

    &:hover:not(:disabled) {
      filter: brightness(1.08);
    }

    &:disabled {
      cursor: not-allowed;
      background: $color-border;
      color: $color-text-muted;
    }
  }
}
</style>
