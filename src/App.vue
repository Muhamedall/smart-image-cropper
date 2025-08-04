<script setup lang="ts">
import FileUploader from './components/FileUploader.vue'
import SocialMediaPreviews from './components/SocialMediaPreviews.vue'
import { useImageStore } from '@/stores/imageStore'


const imageStore = useImageStore()
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <h1>Smart Image Cropper</h1>
      <p>Upload your image and get optimized crops for social media platforms</p>
    </header>

    <main class="app-main">
      <FileUploader />
      <SocialMediaPreviews v-if="imageStore.uploadedImage" />
    </main>

    <footer class="app-footer">
      <p>© 2023 Smart Image Cropper</p>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}

.app-header {
  text-align: center;
  margin-bottom: 2rem;
  
  h1 {
    color: var(--color-primary);
    margin-bottom: 0.5rem;
  }
}

.app-main {
  flex: 1;
}

.app-footer {
  text-align: center;
  margin-top: 2rem;
  padding: 1rem;
  border-top: 1px solid var(--color-border);
}
</style>