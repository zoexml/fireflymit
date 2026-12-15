<script setup lang="ts">
import { EmptyState } from '@fireflymit/ui'
</script>

<template>
  <div class="empty-state-size">
    <EmptyState size="small" title="small" description="紧凑场景，例如表格空态" />
    <EmptyState size="default" title="default" description="与 ElEmpty 默认尺寸一致" />
    <EmptyState size="large" title="large" description="整页空态或首次使用引导" />
  </div>
</template>

<style scoped>
.empty-state-size {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}
</style>
