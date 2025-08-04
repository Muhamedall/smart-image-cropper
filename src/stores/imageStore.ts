import { ref } from 'vue'
import { defineStore } from 'pinia'
import { UploadcareFile } from '@uploadcare/upload-client'

export const useImageStore = defineStore('image', () => {
  const uploadedImage = ref<UploadcareFile | null>(null)

  const setUploadedImage = (file: UploadcareFile) => {
    uploadedImage.value = file
  }

  const clearUploadedImage = () => {
    uploadedImage.value = null
  }

  return {
    uploadedImage,
    setUploadedImage,
    clearUploadedImage
  }
})