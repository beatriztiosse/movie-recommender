<template>
  <section class="training-logs">
    <div class="training-logs__header">
      <div>
        <span class="training-logs__eyebrow">Logs</span>
        <h2>Training logs</h2>
      </div>
    </div>

    <div v-if="logs.length === 0" class="training-logs__empty">
      No training logs yet.
    </div>

    <ul
      v-else
      ref="logsList"
      class="training-logs__list"
    >
      <li
        v-for="(log, index) in logs"
        :key="index"
        class="training-logs__item"
      >
        {{ log }}
      </li>
    </ul>
  </section>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({
  logs: {
    type: Array,
    default: () => []
  }
})

const logsList = ref(null)

watch(
  () => props.logs.length,
  async () => {
    await nextTick()

    if (logsList.value) {
      logsList.value.scrollTop = logsList.value.scrollHeight
    }
  }
)
</script>

<style scoped lang="scss">
@use '../styles/variables' as *;

.training-logs {
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-xl;
  padding: 24px;
  box-shadow: $shadow-card;
  display: flex;
  flex-direction: column;
  gap: 20px;

  &__header {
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

  &__empty {
    border: 1px dashed $color-border;
    border-radius: $radius-lg;
    padding: 20px;
    color: $color-text-muted;
    background: $color-bg;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 10px;
    overflow-y: auto;
    max-height: 200px;
  }

  &__item {
    padding: 12px 14px;
    border-radius: $radius-md;
    border: 1px solid $color-border;
    background: $color-bg;
    color: $color-text;
    font-size: 0.95rem;
  }
}
</style>
