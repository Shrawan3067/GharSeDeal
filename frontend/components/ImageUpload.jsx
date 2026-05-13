'use client';
import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { validateImageFile, generateFilename, IMAGE_DIMENSIONS } from '../lib/images';

export default function ImageUpload({ 
  type = 'listings', 
  maxSize = 5, 
  maxFiles = 5,
  onImagesChange,
  className = '' 
}) {
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const handleFileSelect = async (files) => {
    setError('');
    setUploading(true);

    try {
      const validFiles = [];
      
      for (const file of files) {
        validateImageFile(file);
        
        if (validFiles.length >= maxFiles) {
          throw new Error(`Maximum ${maxFiles} files allowed`);
        }
        
        validFiles.push(file);
      }

      // Here you would upload to your server/API
      const uploadedImages = await Promise.all(
        validFiles.map(file => uploadImage(file, type))
      );

      const newImages = [...images, ...uploadedImages];
      setImages(newImages);
      onImagesChange?.(newImages);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    onImagesChange?.(newImages);
  };

  return (
    <div className={`image-upload ${className}`}>
      {/* Upload Area */}
      <div
        onClick={() => fileInputRef.current?.click()}
        className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-accent hover:bg-primary-light transition-colors"
      >
        <Upload className="mx-auto mb-2 text-muted" size={24} />
        <p className="text-sm font-medium text-primary mb-1">
          Click to upload images
        </p>
        <p className="text-xs text-muted">
          JPEG, PNG, WebP up to {maxSize}MB each (max {maxFiles} files)
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-xs text-red-600">{error}</p>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={(e) => handleFileSelect(e.target.files)}
        className="hidden"
      />

      {/* Image Preview */}
      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div key={index} className="relative group">
              <img
                src={image.medium}
                alt={`Upload ${index + 1}`}
                className="w-full h-24 object-cover rounded-lg"
              />
              <button
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Loading State */}
      {uploading && (
        <div className="mt-4 text-center">
          <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
          <p className="text-sm text-muted mt-2">Uploading...</p>
        </div>
      )}
    </div>
  );
}

// Helper function for uploading images (replace with your actual API call)
async function uploadImage(file, type) {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('type', type);

  const response = await fetch('/api/upload', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Upload failed');
  }

  return response.json();
}
