// Image utility functions for GharSeDeal application

// Image dimensions for different use cases
export const IMAGE_DIMENSIONS = {
  listings: {
    thumbnail: { width: 150, height: 150 },
    medium: { width: 400, height: 300 },
    large: { width: 1200, height: 800 },
  },
  avatars: {
    thumbnail: { width: 50, height: 50 },
    medium: { width: 150, height: 150 },
  },
  banners: {
    default: { width: 1200, height: 400 },
    mobile: { width: 400, height: 300 },
  },
};

// Base URL for images
export const IMAGE_BASE_URL = '/images';

// Generate image path based on type and size
export function getImagePath(type, size, filename) {
  const folders = {
    listings: {
      thumbnail: 'listings/thumbnails',
      medium: 'listings/medium',
      large: 'listings/large',
    },
    avatars: {
      thumbnail: 'avatars/thumbnails',
      medium: 'avatars/medium',
    },
    banners: {
      default: 'banners',
      mobile: 'banners',
    },
  };

  const folder = folders[type]?.[size];
  if (!folder) {
    console.error(`Invalid image type or size: ${type}, ${size}`);
    return '/images/placeholder.jpg';
  }

  return `${IMAGE_BASE_URL}/${folder}/${filename}`;
}

// Generate all image sizes for a listing
export function getListingImages(filename) {
  return {
    thumbnail: getImagePath('listings', 'thumbnail', `${filename}-thumb.jpg`),
    medium: getImagePath('listings', 'medium', `${filename}-med.jpg`),
    large: getImagePath('listings', 'large', `${filename}-lg.jpg`),
  };
}

// Generate avatar images for a user
export function getAvatarImages(filename) {
  return {
    thumbnail: getImagePath('avatars', 'thumbnail', `${filename}-thumb.jpg`),
    medium: getImagePath('avatars', 'medium', `${filename}-med.jpg`),
  };
}

// Placeholder images
export const PLACEHOLDER_IMAGES = {
  listing: `${IMAGE_BASE_URL}/placeholders/listing-placeholder.jpg`,
  avatar: `${IMAGE_BASE_URL}/placeholders/avatar-placeholder.png`,
  banner: `${IMAGE_BASE_URL}/placeholders/banner-placeholder.jpg`,
};

// Get appropriate image based on viewport size
export function getResponsiveImage(images, size = 'medium') {
  if (!images) return PLACEHOLDER_IMAGES.listing;
  
  // Return the requested size if available
  if (images[size]) return images[size];
  
  // Fallback to medium if requested size not available
  if (images.medium) return images.medium;
  
  // Final fallback to thumbnail
  if (images.thumbnail) return images.thumbnail;
  
  return PLACEHOLDER_IMAGES.listing;
}

// Validate image file
export function validateImageFile(file) {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Invalid file type. Only JPEG, PNG, and WebP are allowed.');
  }

  if (file.size > maxSize) {
    throw new Error('File too large. Maximum size is 10MB.');
  }

  return true;
}

// Generate unique filename
export function generateFilename(originalName, prefix = '') {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2);
  const extension = originalName.split('.').pop();
  const baseName = originalName.split('.').slice(0, -1).join('.');
  
  return `${prefix}${baseName}-${timestamp}-${random}.${extension}`;
}
