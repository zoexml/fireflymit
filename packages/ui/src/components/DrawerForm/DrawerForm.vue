<script setup lang="ts">
import type { Slots } from 'vue'
import type { DrawerFormEmits, FormPanelExpose } from './DrawerForm.types'
import { ElDrawer } from 'element-plus'
import { computed, useSlots, useTemplateRef } from 'vue'
import { createNamespace } from '~/_utils'
import FormFooter from '../_shared/FormFooter.vue'
import ProForm from '../ProForm/ProForm.vue'
import { drawerFormProps } from './DrawerForm.types'

defineOptions({ name: 'DrawerForm', inheritAttrs: false })

const props = defineProps(drawerFormProps)
const emit = defineEmits<DrawerFormEmits>()

const visible = defineModel<boolean>({ default: false })
const formModel = defineModel<Record<string, any>>('form', { default: () => ({}) })
const submitting = defineModel<boolean>('loading', { default: false })

const slots: Slots = useSlots()
const formRef = useTemplateRef<FormPanelExpose>('formRef')
const [className, bem] = createNamespace('drawer-form')

const formSlotNames = computed<string[]>(() =>
  Object.keys(slots).filter((slotName: string) => !['default', 'footer', 'form'].includes(slotName)),
)

const getOutput = () => formRef.value?.getOutput() ?? { ...formModel.value }

const validateForm = async () => {
  try {
    const result = await formRef.value?.validate()
    return result !== false
  } catch (error) {
    emit('validateError', error)
    return false
  }
}

const handleCancel = () => {
  emit('cancel')
  visible.value = false
}

const handleReset = () => {
  formRef.value?.reset()
  emit('reset')
}

const handleSubmit = async () => {
  const isValid = await validateForm()
  if (!isValid) return

  const values = getOutput()
  submitting.value = true
  emit('submit', values)

  try {
    await props.submit?.(values)
    emit('success', values)
    if (props.closeOnSuccess) {
      visible.value = false
    }
  } finally {
    submitting.value = false
  }
}

const handleClosed = () => {
  if (props.resetOnClosed) {
    formRef.value?.reset()
  }
  emit('closed')
}

defineExpose({
  ref: formRef,
  validate: validateForm,
  reset: handleReset,
  submit: handleSubmit,
  getOutput,
})
</script>

<template>
  <ElDrawer
    v-model="visible"
    :class="className"
    :destroy-on-close="destroyOnClose"
    :direction="direction"
    :size="size"
    :title="title"
    v-bind="$attrs"
    @close="emit('close')"
    @closed="handleClosed"
    @open="emit('open')"
    @opened="emit('opened')"
  >
    <section :class="bem('__panel')">
      <div :class="bem('__body')">
        <slot name="form" :form="formModel" :form-ref="formRef">
          <ProForm
            ref="formRef"
            v-model="formModel"
            :gutter="gutter"
            :items="items"
            :label-position="labelPosition"
            :label-width="labelWidth"
            :sanitize-output="sanitizeOutput"
            :show-reset="false"
            :show-submit="false"
            :span="span"
            v-bind="formAttrs"
          >
            <template v-for="slotName in formSlotNames" :key="slotName" #[slotName]="slotProps">
              <slot :name="slotName" v-bind="slotProps" />
            </template>
          </ProForm>
        </slot>
      </div>

      <footer v-if="showFooter" :class="bem('__footer')">
        <slot
          name="footer"
          :cancel="handleCancel"
          :form="formModel"
          :loading="submitting"
          :reset="handleReset"
          :submit="handleSubmit"
        >
          <FormFooter
            :cancel-text="cancelText"
            :disabled-submit="disabledSubmit"
            :loading="submitting"
            :reset-text="resetText"
            :show-cancel="showCancel"
            :show-reset="showReset"
            :show-submit="showSubmit"
            :submit-text="submitText"
            @cancel="handleCancel"
            @reset="handleReset"
            @submit="handleSubmit"
          />
        </slot>
      </footer>
    </section>
  </ElDrawer>
</template>

<style lang="scss">
@use '../../styles/mixins' as *;

.ffm-drawer-form {
  &.el-drawer {
    box-shadow: -16px 0 42px rgb(15 23 42 / 14%);
  }

  &__panel {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 0;
  }

  &__body {
    flex: 1;
    min-height: 0;

    // 与 DialogForm 内容区的有效内边距一致：.el-dialog__body 的 8px 0 10px + __body 的 0 24px 4px
    padding: 8px 24px 14px;
    overflow: auto;
  }

  &__footer {
    @include form-footer(16px);
  }

  .el-drawer__header {
    align-items: center;
    padding: 20px 16px 8px;
    margin-bottom: 0;
    border-bottom: 1px solid var(--el-border-color-lighter);
  }

  .el-drawer__title {
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    color: var(--el-text-color-primary);
  }

  // 与 DialogForm 的 .el-dialog__headerbtn 对齐：44×44、距右 8px、图标 16px、默认 info 色。
  // 按钮留在 flex 行内，用负外边距抵消自身高度，避免把标题区撑高。
  // hover / focus 变主色由 Element Plus 的 .el-drawer__close-btn:hover i 规则负责。
  .el-drawer__close-btn {
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    padding: 0;
    margin: -10px -8px -10px 0;
    font-size: 16px;
    color: var(--el-color-info);
  }

  .el-drawer__body {
    padding: 0;
  }

  // ProForm 的 scoped 样式权重与这里相同（.ffm-form[data-v]），且打包后排在后面；
  // 重复类名提高权重，确保抽屉内始终使用透明底、无内边距。
  .ffm-form.ffm-form {
    padding: 0;
    background-color: transparent;
  }

  .ffm-form__row {
    row-gap: 2px;
  }

  .el-form-item {
    margin-bottom: 18px;
  }

  .el-select,
  .el-date-editor,
  .el-input-number {
    width: 100%;
  }
}

@media (width <= 768px) {
  .ffm-drawer-form {
    width: 100% !important;

    &__body {
      // 与 DialogForm 移动端的有效内边距一致：.el-dialog__body 的 8px 0 10px + __body 的 4px 16px 0
      padding: 12px 16px 10px;
    }

    &__footer {
      flex-wrap: wrap;
      padding: 14px 16px 16px;

      .el-button {
        flex: 1;
        min-width: 88px;
      }
    }

    .el-drawer__header {
      padding: 18px 16px 12px;
    }
  }
}
</style>
