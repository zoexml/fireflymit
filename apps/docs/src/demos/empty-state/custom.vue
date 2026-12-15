<script setup lang="ts">
import { EmptyState } from '@fireflymit/ui'
import { ElButton } from 'element-plus'
import { withBase } from 'vitepress'

const image = withBase('/logo.png')
</script>

<template>
  <div class="empty-state-custom">
    <EmptyState
      icon="ri:shopping-bag-3-line"
      title="购物车是空的"
      description="去逛逛，把喜欢的商品加进来"
    />

    <EmptyState :image="image" title="还没有上传图片" description="支持 jpg / png / webp" />

    <EmptyState type="error">
      <ElButton type="primary">
        重新加载
      </ElButton>
      <ElButton>
        返回首页
      </ElButton>
    </EmptyState>
  </div>
</template>

<style scoped>
.empty-state-custom {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}
</style>
