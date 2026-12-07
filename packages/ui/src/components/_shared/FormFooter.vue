<script setup lang="ts">
import { ElButton } from 'element-plus'

defineOptions({ name: 'FormFooter' })

defineProps<FormFooterProps>()

const emit = defineEmits<{
  cancel: []
  reset: []
  submit: []
}>()

interface FormFooterProps {
  cancelText: string
  disabledSubmit: boolean
  loading: boolean
  resetText: string
  showCancel: boolean
  showReset: boolean
  showSubmit: boolean
  submitText: string
}
</script>

<template>
  <ElButton v-if="showCancel" @click="emit('cancel')">
    {{ cancelText }}
  </ElButton>
  <ElButton v-if="showReset" @click="emit('reset')">
    {{ resetText }}
  </ElButton>
  <ElButton
    v-if="showSubmit"
    type="primary"
    :disabled="disabledSubmit || loading"
    :loading="loading"
    @click="emit('submit')"
  >
    {{ submitText }}
  </ElButton>
</template>
