import { useState, useRef } from "react";
import Image from "next/image";

export default function ImageUpload({ onImageUpload, existingImages = [] }) {
  const [previewImages, setPreviewImages] = useState(existingImages);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);

    if (files.length === 0) return;

    // Create preview URLs
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setPreviewImages((prev) => [...prev, ...newPreviews]);

    // Call the callback with the files
    if (onImageUpload) {
      onImageUpload(files);
    }
  };

  const removeImage = (index) => {
    setPreviewImages((prev) => {
      const newImages = [...prev];
      URL.revokeObjectURL(newImages[index]); // Clean up object URL
      newImages.splice(index, 1);
      return newImages;
    });
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Add Images
      </label>

      {/* Preview Images */}
      {previewImages.length > 0 && (
        <div className="grid grid-cols-3 gap-2 mb-4">
          {previewImages.map((src, index) => (
            <div key={index} className="relative group">
              <div className="aspect-square rounded-lg overflow-hidden">
                <Image
                  src={src}
                  alt={`Preview ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload Button */}
      <div className="flex items-center">
        <label className="cursor-pointer bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
          {isUploading ? "Uploading..." : "Choose Images"}
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="sr-only"
            disabled={isUploading}
            ref={fileInputRef}
          />
        </label>
        {isUploading && (
          <div className="ml-4">
            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}
      </div>

      <p className="mt-2 text-sm text-gray-500">
        Select one or more images to upload (PNG, JPG, GIF)
      </p>
    </div>
  );
}
