<script setup lang="ts">
import { ElEmpty } from 'element-plus'
import { computed, useSlots } from 'vue'
import { createNamespace } from '~/_utils'
import SvgIcon from '../SvgIcon/SvgIcon.vue'
import { EMPTY_STATE_PRESETS } from './EmptyState.constants'
import { emptyStateProps } from './EmptyState.types'

defineOptions({ name: 'EmptyState' })

const props = defineProps(emptyStateProps)

const [className, bem] = createNamespace('empty-state')

const slots = useSlots()

const preset = computed(() => EMPTY_STATE_PRESETS[props.type] ?? EMPTY_STATE_PRESETS.empty)

/** 主文案：props 优先，回退到预设文案 */
const displayTitle = computed(() => props.title || preset.value.title)

/** 补充说明：props 优先，回退到预设文案 */
const displayDescription = computed(() => props.description || preset.value.description)

/** 预设图标：props 优先 */
const displayIcon = computed(() => props.icon || preset.value.icon)

/** 有自定义图标或 image 插槽时接管 ElEmpty 的插画区；image 插槽优先，其次 image prop 交给 ElEmpty 渲染 */
const showIconSlot = computed(() => Boolean(slots.image || (!props.image && displayIcon.value)))

/** 有主文案、补充说明或 description 插槽时接管 ElEmpty 的描述区 */
const useCustomDescription = computed(() => Boolean(
  displayTitle.value || displayDescription.value || slots.description,
))
</script>

<template>
  <ElEmpty
    :class="[className, bem(size)]"
    :image="slots.image ? '' : image"
    role="status"
  >
    <template v-if="showIconSlot" #image>
      <slot name="image">
        <SvgIcon :icon="displayIcon" :class="bem('icon')" />
      </slot>
    </template>

    <template v-if="useCustomDescription" #description>
      <slot name="description">
        <p v-if="displayTitle" :class="bem('title')">
          {{ displayTitle }}
        </p>
        <p v-if="displayDescription" :class="bem('description')">
          {{ displayDescription }}
        </p>
      </slot>
    </template>

    <template v-if="slots.default" #default>
      <slot />
    </template>
  </ElEmpty>
</template>

<style lang="scss" scoped>
.ffm-empty-state {
  // 尺寸通过 ElEmpty 自身的 CSS 变量控制，default 保持 ElEmpty 默认值
  &--small {
    --el-empty-padding: 16px 0;
    --el-empty-image-width: 80px;
    --el-empty-description-margin-top: 12px;
    --el-empty-bottom-margin-top: 12px;
  }

  &--large {
    --el-empty-padding: 56px 0;
    --el-empty-image-width: 200px;
  }

  // 与 SvgIcon 的 .ffm-svg-icon（同权重）区分，抬高一级选择器权重
  .el-empty__image &--icon {
    width: 100%;
    height: auto;
    color: var(--el-svg-monochrome-grey);
  }

  // 覆盖 .el-empty__description p 的默认字色与字号
  &--title {
    font-size: 16px;
    font-weight: 500;
    color: var(--el-text-color-primary, #303133);
  }

  &--description {
    margin-top: 4px;
    font-size: 14px;
    color: var(--el-text-color-secondary, #909399);
  }
}
</style>
