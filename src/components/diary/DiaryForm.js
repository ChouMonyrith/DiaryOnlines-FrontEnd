"use client";
import { useState, useEffect } from "react";

export default function DiaryForm({
  initialData = {}, // if editing, pass diary data
  onSubmit,
  uploading,
  onCancel,
}) {
  const [title, setTitle] = useState(initialData.title || "");
  const [content, setContent] = useState(initialData.content || "");
  const [isPublic, setIsPublic] = useState(initialData.publicEntry ?? true);
  const [tags, setTags] = useState(initialData.tags || "");
  const [link, setLink] = useState(initialData.link || "");
  const [videoUrl, setVideoUrl] = useState(initialData.videoUrl || "");
  const [imageUrl, setImageUrl] = useState(initialData.imageUrl || "");

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || "");
      setContent(initialData.content || "");
      setIsPublic(initialData.publicEntry ?? true);
      setTags(initialData.tags || "");
      setLink(initialData.link || "");
      setVideoUrl(initialData.videoUrl || "");
      setImageUrl(initialData.imageUrl || "");
    }
  }, [initialData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      title,
      content,
      publicEntry: isPublic,
      tags,
      link,
      videoUrl,
      imageUrl, // <-- user enters a URL here
    });
  };

  return (
    <div className="bg-white rounded-xl shadow p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4">
        {initialData?.id ? "Edit Diary" : "New Diary Entry"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Title */}
        <div>
          <label className="block mb-1 font-medium">Title</label>
          <input
            type="text"
            placeholder="Diary title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md"
            disabled={uploading}
          />
        </div>

        {/* Content */}
        <div>
          <label className="block mb-1 font-medium">Content</label>
          <textarea
            rows={6}
            placeholder="Write your diary..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            className="w-full px-4 py-2 border rounded-md"
            disabled={uploading}
          />
        </div>

        {/* Tags */}
        <div>
          <label className="block mb-1 font-medium">
            Tags (comma separated)
          </label>
          <input
            type="text"
            value={tags}
            placeholder="e.g. travel, food, diary"
            onChange={(e) => setTags(e.target.value)}
            className="w-full px-4 py-2 border rounded-md"
            disabled={uploading}
          />
        </div>

        {/* Link */}
        <div>
          <label className="block mb-1 font-medium">Link</label>
          <input
            type="url"
            placeholder="https://example.com"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className="w-full px-4 py-2 border rounded-md"
            disabled={uploading}
          />
        </div>

        {/* Image URL */}
        <div>
          <label className="block mb-1 font-medium">Image URL</label>
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full px-4 py-2 border rounded-md"
            disabled={uploading}
          />
          {imageUrl && (
            <img
              src={imageUrl}
              alt="Preview"
              className="mt-2 w-32 h-32 object-cover rounded-md border"
              onError={(e) => (e.target.style.display = "none")} // hide broken images
            />
          )}
        </div>

        {/* Video URL */}
        <div>
          <label className="block mb-1 font-medium">Video URL</label>
          <input
            type="url"
            placeholder="YouTube / Vimeo link"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="w-full px-4 py-2 border rounded-md"
            disabled={uploading}
          />
        </div>

        {/* Public Toggle */}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="isPublic"
            checked={isPublic}
            onChange={(e) => setIsPublic(e.target.checked)}
            className="h-4 w-4 text-blue-600 border-gray-300 rounded"
            disabled={uploading}
          />
          <label htmlFor="isPublic" className="ml-2 text-sm text-gray-900">
            Public
          </label>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="px-6 py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700"
            disabled={uploading}
          >
            {uploading ? "Saving..." : initialData?.id ? "Update" : "Create"}
          </button>
          <button
            type="button"
            className="px-6 py-2 rounded-md border bg-gray-100 font-medium"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
