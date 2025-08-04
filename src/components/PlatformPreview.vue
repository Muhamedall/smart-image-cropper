<script setup lang="ts">
import { computed, ref } from 'vue'
import Button from '@/components/Ui/Button.vue'
import Card from '@/components/Ui/Card.vue'

const props = defineProps<{
  platform: string
  imageUrl: string
  dimensions: string
  cssClass?: string
  width: number
  height: number
  displayName: string
}>()

const isLoading = ref(false)
const downloadError = ref<string|null>(null)

const platformInfo = computed(() => {
  switch (props.platform) {
    case 'instagram-square': return { name: props.displayName, color: '#E1306C', icon: 'instagram' }
    case 'instagram-story': return { name: props.displayName, color: '#E1306C', icon: 'instagram' }
    case 'facebook-post': 
    case 'facebook-cover': return { name: props.displayName, color: '#1877F2', icon: 'facebook' }
    case 'twitter-post': return { name: props.displayName, color: '#1DA1F2', icon: 'twitter' }
    case 'linkedin-post':
    case 'linkedin-cover': return { name: props.displayName, color: '#0077B5', icon: 'linkedin' }
    default: return { name: props.displayName, color: '#666', icon: null }
  }
})

const downloadImage = async () => {
  isLoading.value = true
  downloadError.value = null
  
  try {
   
    const img = new Image()
    img.crossOrigin = 'Anonymous'
    
  
    img.src = props.imageUrl

    // Wait for image to load
    await new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = () => reject(new Error('Failed to load image'))
      setTimeout(() => reject(new Error('Image load timed out')), 10000)
    })

   
    const canvas = document.createElement('canvas')
    canvas.width = props.width
    canvas.height = props.height
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Could not get canvas context')

    
    const imgRatio = img.naturalWidth / img.naturalHeight
    const targetRatio = props.width / props.height
    
    let sourceWidth, sourceHeight, sourceX = 0, sourceY = 0
    
    if (imgRatio > targetRatio) {
      
      sourceHeight = img.naturalHeight
      sourceWidth = sourceHeight * targetRatio
      sourceX = (img.naturalWidth - sourceWidth) / 2
    } else {
      
      sourceWidth = img.naturalWidth
      sourceHeight = sourceWidth / targetRatio
      sourceY = (img.naturalHeight - sourceHeight) / 2
    }


    ctx.drawImage(
      img,
      sourceX, sourceY, sourceWidth, sourceHeight,
      0, 0, props.width, props.height
    )

 
    const dataUrl = canvas.toDataURL('image/jpeg', 0.92)
    
    // Download the image
    const link = document.createElement('a')
    link.href = dataUrl
    link.download = `${props.platform}-${props.width}x${props.height}.jpg`
    document.body.appendChild(link)
    link.click()
    
    // Clean up
    setTimeout(() => {
      document.body.removeChild(link)
    }, 200)

  } catch (error) {
    console.error('Download failed:', error)
    downloadError.value = error.message
    
    // Final fallback - download original image
    try {
      const link = document.createElement('a')
      link.href = props.imageUrl
      link.download = `${props.platform}-original.jpg`
      document.body.appendChild(link)
      link.click()
      setTimeout(() => document.body.removeChild(link), 200)
    } catch (fallbackError) {
      console.error('Fallback download failed:', fallbackError)
      downloadError.value = 'Could not download image. Please try another image.'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <Card>
    <div class="platform-preview">
      <div class="platform-header" :style="{ backgroundColor: platformInfo.color }">
        <img 
          v-if="platformInfo.icon" 
          :src="`/src/assets/social-icons/${platformInfo.icon}.svg`" 
          :alt="platformInfo.name"
          class="platform-icon"
        />
        <h3 class="platform-name">{{ platformInfo.name }}</h3>
        <span class="platform-dimensions">{{ dimensions }}</span>
      </div>

      <div class="preview-image-container" :class="cssClass">
        <div class="aspect-ratio-wrapper">
          <img :src="imageUrl" :alt="`${platformInfo.name} preview`" class="preview-image" />
        </div>
      </div>

      <div class="platform-actions">
         <Button 
  @click="downloadImage" 
  variant="outline"
  :disabled="isLoading"
>
  <span v-if="!isLoading">Download ({{width}}×{{height}})</span>
  <span v-else>Processing...</span>
</Button>

        <div v-if="downloadError" class="error-message">{{ downloadError }}</div>
      </div>
    </div>
  </Card>
</template>

<style scoped lang="scss">
.platform-preview {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.platform-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: white;
}

.platform-icon {
  width: 24px;
  height: 24px;
  filter: brightness(0) invert(1);
}

.platform-name {
  margin: 0;
  font-size: 1rem;
  flex-grow: 1;
  font-weight: 600;
}

.platform-dimensions {
  font-size: 0.875rem;
  opacity: 0.9;
  background: rgba(0,0,0,0.2);
  padding: 2px 6px;
  border-radius: 4px;
}

.preview-image-container {
  flex-grow: 1;
  padding: 0;
  background-color: var(--color-bg-secondary);
  
  .aspect-ratio-wrapper {
    position: relative;
    width: 100%;
    overflow: hidden;
    background: linear-gradient(45deg, #f0f0f0 25%, #e0e0e0 25%, #e0e0e0 50%, #f0f0f0 50%, #f0f0f0 75%, #e0e0e0 75%);
    background-size: 20px 20px;
    
    padding-bottom: 100%;
  }
  
  
  .preview-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }
  
  &:hover .preview-image {
    transform: scale(1.02);
  }
}

.platform-actions {
  padding: 1rem;
  border-top: 1px solid var(--color-border);
  background-color: var(--color-bg);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.error-message {
  color: var(--color-error);
  font-size: 0.8rem;
}

@media (max-width: 768px) {
  .platform-header {
    padding: 0.5rem;
  }
  
  .platform-name {
    font-size: 0.9rem;
  }
  
  .platform-dimensions {
    display: none;
  }
}
</style>