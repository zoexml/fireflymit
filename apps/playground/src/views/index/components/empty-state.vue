<script setup lang="ts">
import { ElButton } from 'element-plus'

const types = ['empty', 'search', 'error', 'network', 'permission'] as const

const sizes = ['small', 'default', 'large'] as const

const image = '/vite.svg'
</script>

<template>
  <div class="space-y-8">
    <div>
      <h3 class="mb-3 text-gray-600 font-medium">
        预设状态（type）
      </h3>
      <div class="grid grid-cols-5 gap-3 rounded-lg bg-white p-4">
        <div
          v-for="type in types"
          :key="type"
          class="border border-gray-200 rounded"
        >
          <FEmptyState :type="type" size="small" />
          <div class="border-t border-gray-100 py-1 text-center text-xs text-gray-400">
            {{ type }}
          </div>
        </div>
      </div>
    </div>

    <div>
      <h3 class="mb-3 text-gray-600 font-medium">
        尺寸
      </h3>
      <div class="flex flex-wrap gap-3 rounded-lg bg-white p-4">
        <FEmptyState
          v-for="size in sizes"
          :key="size"
          :size="size"
          title="自定义标题"
          description="这是一段补充说明，用来解释当前状态和下一步可以做什么。"
        />
      </div>
    </div>

    <div>
      <h3 class="mb-3 text-gray-600 font-medium">
        自定义图标 / 图片（icon / image）
      </h3>
      <div class="flex flex-wrap gap-3 rounded-lg bg-white p-4">
        <FEmptyState
          icon="ri:shopping-bag-3-line"
          title="购物车是空的"
          description="去逛逛，把喜欢的商品加进来"
        />
        <FEmptyState
          :image="image"
          title="还没有上传图片"
          description="支持 jpg / png / webp"
        />
      </div>
    </div>

    <div>
      <h3 class="mb-3 text-gray-600 font-medium">
        操作区（默认插槽）
      </h3>
      <div class="rounded-lg bg-white p-4">
        <FEmptyState type="error">
          <ElButton type="primary">
            重新加载
          </ElButton>
          <ElButton>
            返回首页
          </ElButton>
        </FEmptyState>
      </div>
    </div>

    <div>
      <h3 class="mb-3 text-gray-600 font-medium">
        ProTable 空态（默认使用 EmptyState）
      </h3>
      <div class="rounded-lg bg-white p-4">
        <FProTable :columns="[{ prop: 'name', label: '姓名' }]" :data="[]" />
      </div>
    </div>
  </div>
</template>
