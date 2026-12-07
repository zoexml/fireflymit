<!-- 基础横幅组件 -->
<script setup lang="ts">
import type { BannerMeteor } from './Banner.types'
import { computed, onMounted, ref } from 'vue'
import { createNamespace } from '~/_utils'
import { bannerProps } from './Banner.types'

defineOptions({ name: 'Banner' })

const props = defineProps(bannerProps)
const emit = defineEmits<{
  (e: 'click'): void
  (e: 'buttonClick'): void
}>()

const [className, bem] = createNamespace('banner')

// 计算按钮样式属性
const buttonColor = computed(() => props.buttonConfig?.color ?? 'var(--el-color-white, #fff)')
const buttonTextColor = computed(() => props.buttonConfig?.textColor ?? 'var(--el-text-color-primary)')
const buttonRadius = computed(() => props.buttonConfig?.radius ?? '6px')

const generateMeteors = (count: number): BannerMeteor[] => {
  const segmentWidth = 100 / count
  return Array.from({ length: count }, (_, index) => {
    const segmentStart = index * segmentWidth
    const x = segmentStart + Math.random() * segmentWidth
    const isSlow = Math.random() > 0.5
    return {
      x,
      speed: isSlow ? 5 + Math.random() * 3 : 2 + Math.random() * 2,
      delay: Math.random() * 5,
    }
  })
}

// 流星数据
const meteors = ref<BannerMeteor[]>([])
onMounted(() => {
  if (props.meteorConfig?.enabled) {
    meteors.value = generateMeteors(props.meteorConfig?.count ?? 10)
  }
})
</script>

<template>
  <div :class="[className, { 'has-decoration': decoration }, boxStyle]" :style="{ height }" @click="emit('click')">
    <!-- 流星效果 -->
    <div v-if="meteorConfig?.enabled && dark" :class="bem('__meteors')">
      <span
        v-for="(meteor, index) in meteors"
        :key="index"
        class="meteor"
        :style="{
          top: '-60px',
          left: `${meteor.x}%`,
          animationDuration: `${meteor.speed}s`,
          animationDelay: `${meteor.delay}s`,
        }"
      />
    </div>

    <div :class="bem('__content')">
      <!-- title slot -->
      <slot name="title">
        <p v-if="title" :class="bem('__title')" :style="{ color: titleColor }">
          {{ title }}
        </p>
      </slot>

      <!-- subtitle slot -->
      <slot name="subtitle">
        <p v-if="subtitle" :class="bem('__subtitle')" :style="{ color: subtitleColor }">
          {{ subtitle }}
        </p>
      </slot>

      <!-- button slot -->
      <slot name="button">
        <div
          v-if="buttonConfig?.show"
          :class="bem('__button')"
          :style="{
            backgroundColor: buttonColor,
            color: buttonTextColor,
            borderRadius: buttonRadius,
          }"
          @click.stop="emit('buttonClick')"
        >
          {{ buttonConfig?.text }}
        </div>
      </slot>

      <!-- default slot -->
      <slot />

      <!-- background image -->
      <img
        v-if="imageConfig.src"
        :class="bem('__background-image')"
        :src="imageConfig.src"
        :style="{ width: imageConfig.width, bottom: imageConfig.bottom, right: imageConfig.right }"
        loading="lazy"
        alt="背景图片"
      >
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ffm-banner {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 2rem;
  overflow: hidden;
  color: var(--el-color-white, #fff);
  border-radius: calc(var(--custom-radius, 4px) + 2px);

  &__content {
    position: relative;
    z-index: 1;
  }

  &__title {
    margin: 0 0 0.5rem;
    font-size: 1.5rem;
    font-weight: 600;
  }

  &__subtitle {
    position: relative;
    z-index: 10;
    margin: 0 0 1.5rem;
    font-size: 0.9rem;
    opacity: 0.9;
  }

  &__button {
    box-sizing: border-box;
    display: inline-block;
    min-width: 80px;
    height: var(--el-component-custom-height, 32px);
    padding: 0 12px;
    font-size: 14px;
    line-height: var(--el-component-custom-height, 32px);
    text-align: center;
    cursor: pointer;
    user-select: none;
    transition: all 0.3s;

    &:hover {
      opacity: 0.8;
    }
  }

  &__background-image {
    position: absolute;
    right: 0;
    bottom: -3rem;
    z-index: 0;
    width: 12rem;
  }

  &.has-decoration::after {
    position: absolute;
    right: -10%;
    bottom: -20%;
    width: 60%;
    height: 140%;
    content: '';
    background: rgb(255 255 255 / 10%);
    border-radius: 30%;
    transform: rotate(-20deg);
  }

  &__meteors {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;

    .meteor {
      position: absolute;
      width: 2px;
      height: 60px;
      background: linear-gradient(to top, rgb(255 255 255 / 40%), rgb(255 255 255 / 10%), transparent);
      opacity: 0;
      transform-origin: top left;
      animation-name: meteor-fall;
      animation-timing-function: linear;
      animation-iteration-count: infinite;

      &::before {
        position: absolute;
        right: 0;
        bottom: 0;
        width: 2px;
        height: 2px;
        content: '';
        background: rgb(255 255 255 / 50%);
      }
    }
  }
}

@keyframes meteor-fall {
  0% {
    opacity: 1;
    transform: translate(0, -60px) rotate(-45deg);
  }

  100% {
    opacity: 0;
    transform: translate(400px, 340px) rotate(-45deg);
  }
}

@media (width <= 640px) {
  .ffm-banner {
    box-sizing: border-box;
    justify-content: flex-start;
    padding: 16px;

    &__title {
      font-size: 1.4rem;
    }

    &__background-image {
      display: none;
    }

    &.has-decoration::after {
      display: none;
    }
  }
}
</style>
