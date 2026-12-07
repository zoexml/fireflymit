<script setup lang="ts">
import type { Slots } from 'vue'
import type { DialogFormEmits, FormPanelExpose } from './DialogForm.types'
import { ElDialog } from 'element-plus'
import { computed, useSlots, useTemplateRef } from 'vue'
import { createNamespace, toCssLength } from '~/_utils'
import FormFooter from '../_shared/FormFooter.vue'
import ProForm from '../ProForm/ProForm.vue'
import { dialogFormProps } from './DialogForm.types'

defineOptions({ name: 'DialogForm', inheritAttrs: false })

const props = defineProps(dialogFormProps)
const emit = defineEmits<DialogFormEmits>()

const visible = defineModel<boolean>({ default: false })
const formModel = defineModel<Record<string, any>>('form', { default: () => ({}) })
const submitting = defineModel<boolean>('loading', { default: false })

const slots: Slots = useSlots()
const formRef = useTemplateRef<FormPanelExpose>('formRef')
const [className, bem] = createNamespace('dialog-form')

const formSlotNames = computed<string[]>(() =>
  Object.keys(slots).filter((slotName: string) => !['default', 'footer', 'form'].includes(slotName)),
)

const dialogStyle = computed(() => ({
  maxHeight: toCssLength(props.maxHeight),
}))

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
  <ElDialog
    v-model="visible"
    :align-center="alignCenter"
    :class="className"
    :destroy-on-close="destroyOnClose"
    :title="title"
    :width="width"
    :style="dialogStyle"
    v-bind="$attrs"
    @close="emit('close')"
    @closed="handleClosed"
    @open="emit('open')"
    @opened="emit('opened')"
  >
    <section :class="bem('__body')">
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
    </section>

    <template v-if="showFooter" #footer>
      <div :class="bem('__footer')">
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
      </div>
    </template>
  </ElDialog>
</template>

<style lang="scss">
@use '../../styles/mixins' as *;

.ffm-dialog-form {
  // Element Plus 在 .el-dialog 上默认有 16px 内边距，会把 header/footer 的分隔线
  // 和背景一起向内缩；这里交给组件自己的 header/body/footer 内边距控制。
  // 提高一层 specificity，避免文档站等 CSS 顺序不同时被 .el-dialog 覆盖。
  &.el-dialog {
    display: flex;
    flex-direction: column;
    padding: 0;
    overflow: hidden;
    border: 1px solid var(--el-border-color-extra-light);
    border-radius: 10px;
    box-shadow: 0 18px 54px rgb(15 23 42 / 20%);
  }

  &__body {
    padding: 0 24px 4px;
  }

  &__footer {
    @include form-footer(16px);
  }

  .el-dialog__header {
    flex-shrink: 0;
    padding: 20px 16px 8px;
    margin-right: 0;
  }

  .el-dialog__title {
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    color: var(--el-text-color-primary);
  }

  .el-dialog__headerbtn {
    top: 10px;
    right: 8px;
    width: 44px;
    height: 44px;
  }

  .el-dialog__body {
    flex: 1;
    min-height: 0;
    padding: 8px 0 10px;
    overflow: auto;
  }

  .el-dialog__footer {
    flex-shrink: 0;
    padding: 0;
  }

  // ProForm 的 scoped 样式权重与这里相同（.ffm-form[data-v]），且打包后排在后面；
  // 重复类名提高权重，确保弹窗内始终使用透明底、无内边距。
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
  .ffm-dialog-form {
    width: calc(100vw - 32px) !important;
    margin-top: 8vh;

    &__body {
      padding: 4px 16px 0;
    }

    &__footer {
      flex-wrap: wrap;
      padding: 14px 16px 16px;

      .el-button {
        flex: 1;
        min-width: 88px;
      }
    }

    .el-dialog__header {
      padding: 18px 16px 12px;
    }
  }
}
</style>
