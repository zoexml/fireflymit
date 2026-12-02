<script setup lang="ts">
import { ref } from 'vue'
import { componentMap, components } from './components'

const activeComponent = ref(components[0].value)
</script>

<template>
  <div class="page-layout">
    <div class="toolbar flex flex-wrap gap-2 rounded-lg bg-gray-100 p-3">
      <el-radio-group v-model="activeComponent" size="small">
        <el-radio-button v-for="item in components" :key="item.value" :value="item.value">
          {{ item.label }}
        </el-radio-button>
      </el-radio-group>
    </div>

    <div class="content-area">
      <el-scrollbar class="content-scrollbar" height="100%" view-class="content-scroll">
        <component :is="componentMap[activeComponent as keyof typeof componentMap]" v-if="activeComponent" />
      </el-scrollbar>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.page-layout {
  box-sizing: border-box;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  min-height: 0;
  padding: 16px;
  overflow: hidden;

  .toolbar {
    flex-shrink: 0;
  }

  .content-area {
    flex: 1;
    min-width: 0;
    min-height: 0;
    overflow: hidden;

    .content-scrollbar {
      min-width: 0;
      height: 100%;
      min-height: 0;

      :deep(.el-scrollbar__wrap) {
        overscroll-behavior: contain;
      }

      :deep(.content-scroll) {
        box-sizing: border-box;
        display: flex;
        height: 100%;
        min-height: 0;
        padding: 0 4px 4px;
      }
    }
  }
}
</style>
