<script setup lang="ts">
import { EmptyState } from '@fireflymit/ui'

const types = ['empty', 'search', 'error', 'network', 'permission'] as const
</script>

<template>
  <div class="empty-state-demo">
    <div v-for="type in types" :key="type" class="empty-state-demo__item">
      <EmptyState :type="type" size="small" />
      <span class="empty-state-demo__label">{{ type }}</span>
    </div>
  </div>
</template>

<style scoped>
.empty-state-demo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}

.empty-state-demo__item {
  border: 1px solid var(--el-border-color-lighter);
  border-radius: 8px;
}

.empty-state-demo__label {
  display: block;
  padding: 4px 0;
  font-size: 12px;
  color: var(--el-text-color-secondary);
  text-align: center;
  border-top: 1px solid var(--el-border-color-lighter);
}
</style>
