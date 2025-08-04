<script setup lang="ts">
import { computed } from 'vue'
import { useImageStore } from '@/stores/imageStore'

import { useImageProcessor } from '@/composables/useImageProcessor'
import PlatformPreview from '@/components/PlatformPreview.vue'

const imageStore = useImageStore()
const { generatePlatformCrops } = useImageProcessor()

const platformCrops = computed(() => {
  if (!imageStore.uploadedImage?.cdnUrl) return []
  return generatePlatformCrops(imageStore.uploadedImage.cdnUrl)
})
</script>

<template>
  <div class="social-previews">
    <h2 class="section-title">Social Media Previews</h2>
    <p class="section-subtitle">Optimized crops for each platform</p>

    <div class="previews-grid">
     <PlatformPreview
  v-for="crop in platformCrops"
  :key="crop.platform"
  :platform="crop.platform"
  :image-url="crop.url"
  :dimensions="crop.dimensions"
  :css-class="crop.cssClass"
  :width="crop.width"
  :height="crop.height"
  :display-name="crop.displayName"
/>

    </div>
  </div>
</template>

<style scoped lang="scss">
.social-previews {
  padding: 2rem;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);

  .section-title {
    font-size: 1.5rem;
    font-weight: 700;
    color: #333;
    margin-bottom: 0.25rem;
  }

  .section-subtitle {
    font-size: 1rem;
    color: #666;
    margin-bottom: 1.5rem;
  }

  .previews-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .social-previews {
    padding: 1rem;

    .section-title {
      font-size: 1.25rem;
    }

    .section-subtitle {
      font-size: 0.95rem;
    }

    .previews-grid {
      gap: 1rem;
    }
  }
}

</style>