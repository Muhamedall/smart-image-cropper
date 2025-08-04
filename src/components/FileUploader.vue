<script setup lang="ts">
import { ref } from 'vue'
import { UploadcareFile } from '@uploadcare/upload-client'
import { useImageStore } from '../stores/imageStore'

import ProgressBar from '@/components/Ui/ProgressBar.vue'
import ImagePreview from '@/components/ImagePreview.vue'

const imageStore = useImageStore()
const isUploading = ref(false)
const uploadProgress = ref(0)

const handleFileChange = async (event: Event) => {
  const input = event.target as HTMLInputElement
  if (!input.files?.length) return

  const file = input.files[0]
  isUploading.value = true
  uploadProgress.value = 0

  try {
    // Simulate upload progress
    const interval = setInterval(() => {
      uploadProgress.value += 10
      if (uploadProgress.value >= 90) clearInterval(interval)
    }, 200)

  
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
   
    const url = URL.createObjectURL(file)
    imageStore.setUploadedImage({
      cdnUrl: url,
      name: file.name,
      size: file.size,
      isImage: true,
      mimeType: file.type
    } as UploadcareFile)
  } catch (error) {
    console.error('Upload failed:', error)
  } finally {
    uploadProgress.value = 100
    isUploading.value = false
  }
}
</script>

<template>
  <div class="file-uploader">
    <div v-if="!imageStore.uploadedImage" class="upload-area">
      <label class="upload-label">
        <input 
          type="file" 
          accept="image/jpeg,image/png,image/webp" 
          @change="handleFileChange"
          class="upload-input"
        />
        <div class="upload-content">
          <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"></path>
            <line x1="16" y1="5" x2="22" y2="5"></line>
            <line x1="19" y1="2" x2="19" y2="8"></line>
            <circle cx="9" cy="9" r="2"></circle>
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
          </svg>
          <h3>Upload an Image</h3>
          <p>JPEG, PNG, or WebP. Max 10MB.</p>
        </div>
      </label>
      
      <ProgressBar v-if="isUploading" :value="uploadProgress" />
    </div>

    <ImagePreview 
      v-else 
      :image="imageStore.uploadedImage" 
      @remove="imageStore.clearUploadedImage()"
    />
  </div>
</template>

<style scoped lang="scss">
.file-uploader {
  margin-bottom: 2rem;
}

.upload-area {
  border: 2px dashed var(--color-border);
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
  transition: all 0.2s ease;

  &:hover {
    border-color: var(--color-primary);
  }
}

.upload-label {
  display: block;
  cursor: pointer;
}

.upload-input {
  display: none;
}

.upload-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;

  svg {
    color: var(--color-primary);
  }

  h3 {
    margin: 0;
    font-size: 1.25rem;
  }

  p {
    margin: 0;
    color: var(--color-text-secondary);
  }
}
</style>