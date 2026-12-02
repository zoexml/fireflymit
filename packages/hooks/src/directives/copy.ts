import type { ObjectDirective } from 'vue'

interface CopyElement extends HTMLElement {
  __copyHandler?: () => Promise<boolean>
  __copyValue?: unknown
}

function copyWithExecCommand(text: string): boolean {
  if (typeof document === 'undefined' || typeof document.execCommand !== 'function') {
    return false
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)

  let copied = false
  try {
    textarea.select()
    copied = document.execCommand('copy')
  } catch {
    copied = false
  } finally {
    textarea.remove()
  }

  return copied
}

export async function copyText(text: string): Promise<boolean> {
  const clipboard = typeof navigator === 'undefined' ? undefined : navigator.clipboard

  if (clipboard?.writeText) {
    try {
      await clipboard.writeText(text)
      return true
    } catch {
      // 非安全上下文或权限被拒时走 execCommand 降级
    }
  }

  return copyWithExecCommand(text)
}

export const vCopy: ObjectDirective<CopyElement> = {
  mounted(el, binding) {
    el.__copyValue = binding.value
    el.__copyHandler = async () => {
      if (el.__copyValue === null || el.__copyValue === undefined) return false
      const text = typeof el.__copyValue === 'string' ? el.__copyValue : String(el.__copyValue)
      return copyText(text)
    }
    el.addEventListener('click', el.__copyHandler)
  },

  updated(el, binding) {
    el.__copyValue = binding.value
  },

  unmounted(el) {
    if (el.__copyHandler) {
      el.removeEventListener('click', el.__copyHandler)
    }
    el.__copyHandler = undefined
    el.__copyValue = undefined
  },
}
