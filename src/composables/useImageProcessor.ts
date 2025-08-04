interface PlatformCrop {
  platform: string
  url: string
  dimensions: string
  cssClass: string
  width: number
  height: number
  displayName: string
}

export function useImageProcessor() {
  const generatePlatformCrops = (originalUrl: string): PlatformCrop[] => {
    return [
      // Instagram
      {
        platform: 'instagram-square',
        displayName: 'Instagram Post',
        url: originalUrl,
        dimensions: '1080×1080 (1:1)',
        cssClass: 'crop-square',
        width: 1080,
        height: 1080
      },
      {
        platform: 'instagram-story',
        displayName: 'Instagram Story',
        url: originalUrl,
        dimensions: '1080×1920 (9:16)',
        cssClass: 'crop-story',
        width: 1080,
        height: 1920
      },
      // Facebook
      {
        platform: 'facebook-post',
        displayName: 'Facebook Post',
        url: originalUrl,
        dimensions: '1200×630 (1.91:1)',
        cssClass: 'crop-fb-post',
        width: 1200,
        height: 630
      },
      {
        platform: 'facebook-cover',
        displayName: 'Facebook Cover',
        url: originalUrl,
        dimensions: '820×462 (16:9)',
        cssClass: 'crop-fb-cover',
        width: 820,
        height: 462
      },
      // Twitter
      {
        platform: 'twitter-post',
        displayName: 'Twitter Post',
        url: originalUrl,
        dimensions: '1200×675 (16:9)',
        cssClass: 'crop-twitter-post',
        width: 1200,
        height: 675
      },
      // LinkedIn
      {
        platform: 'linkedin-post',
        displayName: 'LinkedIn Post',
        url: originalUrl,
        dimensions: '1200×627 (1.91:1)',
        cssClass: 'crop-linkedin-post',
        width: 1200,
        height: 627
      },
      {
        platform: 'linkedin-cover',
        displayName: 'LinkedIn Cover',
        url: originalUrl,
        dimensions: '1584×396 (4:1)',
        cssClass: 'crop-linkedin-cover',
        width: 1584,
        height: 396
      }
    ]
  }

  return { generatePlatformCrops }
}