import type { ObjectDirective } from 'vue'

interface RippleElement extends HTMLElement {
  __rippleHandler?: (event: MouseEvent) => void
  __rippleCleanup?: () => void
}

const DEFAULT_RIPPLE_COLOR = 'rgba(0, 0, 0, 0.1)'

const HEX_COLOR_RE = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i
const COLOR_FUNCTION_RE = /^(?:rgb|rgba|hsl|hsla)\([0-9a-z.,%/\s]+\)$/i

const NAMED_COLORS = new Set([
  'aliceblue',
  'antiquewhite',
  'aqua',
  'aquamarine',
  'azure',
  'beige',
  'bisque',
  'black',
  'blanchedalmond',
  'blue',
  'blueviolet',
  'brown',
  'burlywood',
  'cadetblue',
  'chartreuse',
  'chocolate',
  'coral',
  'cornflowerblue',
  'cornsilk',
  'crimson',
  'currentcolor',
  'cyan',
  'darkblue',
  'darkcyan',
  'darkgoldenrod',
  'darkgray',
  'darkgreen',
  'darkgrey',
  'darkkhaki',
  'darkmagenta',
  'darkolivegreen',
  'darkorange',
  'darkorchid',
  'darkred',
  'darksalmon',
  'darkseagreen',
  'darkslateblue',
  'darkslategray',
  'darkslategrey',
  'darkturquoise',
  'darkviolet',
  'deeppink',
  'deepskyblue',
  'dimgray',
  'dimgrey',
  'dodgerblue',
  'firebrick',
  'floralwhite',
  'forestgreen',
  'fuchsia',
  'gainsboro',
  'ghostwhite',
  'gold',
  'goldenrod',
  'gray',
  'green',
  'greenyellow',
  'grey',
  'honeydew',
  'hotpink',
  'indianred',
  'indigo',
  'ivory',
  'khaki',
  'lavender',
  'lavenderblush',
  'lawngreen',
  'lemonchiffon',
  'lightblue',
  'lightcoral',
  'lightcyan',
  'lightgoldenrodyellow',
  'lightgray',
  'lightgreen',
  'lightgrey',
  'lightpink',
  'lightsalmon',
  'lightseagreen',
  'lightskyblue',
  'lightslategray',
  'lightslategrey',
  'lightsteelblue',
  'lightyellow',
  'lime',
  'limegreen',
  'linen',
  'magenta',
  'maroon',
  'mediumaquamarine',
  'mediumblue',
  'mediumorchid',
  'mediumpurple',
  'mediumseagreen',
  'mediumslateblue',
  'mediumspringgreen',
  'mediumturquoise',
  'mediumvioletred',
  'midnightblue',
  'mintcream',
  'mistyrose',
  'moccasin',
  'navajowhite',
  'navy',
  'oldlace',
  'olive',
  'olivedrab',
  'orange',
  'orangered',
  'orchid',
  'palegoldenrod',
  'palegreen',
  'paleturquoise',
  'palevioletred',
  'papayawhip',
  'peachpuff',
  'peru',
  'pink',
  'plum',
  'powderblue',
  'purple',
  'rebeccapurple',
  'red',
  'rosybrown',
  'royalblue',
  'saddlebrown',
  'salmon',
  'sandybrown',
  'seagreen',
  'seashell',
  'sienna',
  'silver',
  'skyblue',
  'slateblue',
  'slategray',
  'slategrey',
  'snow',
  'springgreen',
  'steelblue',
  'tan',
  'teal',
  'thistle',
  'tomato',
  'transparent',
  'turquoise',
  'violet',
  'wheat',
  'white',
  'whitesmoke',
  'yellow',
  'yellowgreen',
])

export function normalizeRippleColor(color?: string): string {
  if (typeof color !== 'string') return DEFAULT_RIPPLE_COLOR

  const value = color.trim()
  if (HEX_COLOR_RE.test(value) || COLOR_FUNCTION_RE.test(value)) return value
  if (NAMED_COLORS.has(value.toLowerCase())) return value

  return DEFAULT_RIPPLE_COLOR
}

function createRipple(event: MouseEvent, el: HTMLElement, color?: string) {
  const rect = el.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const x = event.clientX - rect.left - size / 2
  const y = event.clientY - rect.top - size / 2

  const ripple = document.createElement('span')
  ripple.style.cssText = [
    'position: absolute',
    'border-radius: 50%',
    'pointer-events: none',
    `width: ${size}px`,
    `height: ${size}px`,
    `left: ${x}px`,
    `top: ${y}px`,
    `background-color: ${normalizeRippleColor(color)}`,
    'transform: scale(0)',
    'animation: v-ripple 0.6s ease-out',
  ].join(';')

  const container = document.createElement('span')
  container.style.cssText = [
    'position: absolute',
    'top: 0',
    'left: 0',
    'right: 0',
    'bottom: 0',
    'overflow: hidden',
    'border-radius: inherit',
    'pointer-events: none',
  ].join(';')

  container.appendChild(ripple)
  el.appendChild(container)

  ripple.addEventListener('animationend', () => {
    container.remove()
  })
}

const styleId = 'v-ripple-styles'

function ensureStyles() {
  if (document.getElementById(styleId)) return
  const style = document.createElement('style')
  style.id = styleId
  style.textContent = `@keyframes v-ripple{to{transform:scale(2);opacity:0}}`
  document.head.appendChild(style)
}

export const vRipple: ObjectDirective<RippleElement, string | boolean | undefined> = {
  mounted(el, binding) {
    if (binding.value === false) return

    ensureStyles()

    const color = typeof binding.value === 'string' ? binding.value : undefined

    const computed = getComputedStyle(el)
    if (computed.position === 'static') {
      el.style.position = 'relative'
    }

    el.__rippleHandler = (event: MouseEvent) => {
      createRipple(event, el, color)
    }
    el.addEventListener('mousedown', el.__rippleHandler)
  },

  unmounted(el) {
    if (el.__rippleHandler) {
      el.removeEventListener('mousedown', el.__rippleHandler)
    }
    el.__rippleHandler = undefined
  },
}
