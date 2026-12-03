import {
  defineConfig,
  presetWind3,
  transformerVariantGroup,
} from 'unocss'
import { presetFireflymit } from '../../packages/uno-preset/src'

export default defineConfig({
  preflights: [],
  presets: [
    presetWind3(),
    presetFireflymit(),
  ],
  transformers: [
    transformerVariantGroup(),
  ],
})
