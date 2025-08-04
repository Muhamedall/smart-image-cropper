<script setup lang="ts">
import { UploadcareFile } from '@uploadcare/upload-client'
import Button from '@/components/Ui/Button.vue'

defineProps<{
  image: UploadcareFile
}>()

const emit = defineEmits(['remove'])
</script>

<template>
  <div class="image-preview">
    <div class="preview-header">
      <h3>{{ image.name }}</h3>
      <Button @click="emit('remove')" variant="text" size="small">
        Remove
      </Button>
    </div>
    
    <div class="preview-container">
      <img :src="image.cdnUrl" :alt="image.name" class="preview-image" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.image-preview {
  border: 1px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background-color: var(--color-bg-secondary);
  border-bottom: 1px solid var(--color-border);

  h3 {
    margin: 0;
    font-size: 1rem;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 80%;
  }
}

.preview-container {
  padding: 1rem;
  display: flex;
  justify-content: center;
  background-color: var(--color-bg);
}

.preview-image {
  max-width: 100%;
  max-height: 300px;
  object-fit: contain;
  border-radius: 4px;
}
</style>