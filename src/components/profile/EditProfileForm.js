"use client";

import { useState } from "react";
import api from "@/lib/api";

export default function EditProfileForm({ user, onProfileUpdated, onCancel }) {
  const [username, setUsername] = useState(user.username || "");
  const [bio, setBio] = useState(user.bio || "");
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl || "");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setLoading(true);

      const updatedUser = {
        username,
        bio,
        avatarUrl, // send the URL directly
      };

      const response = await api.put("/users/me", updatedUser);
      if (onProfileUpdated) onProfileUpdated(response.data);
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 mb-6"
    >
      <h2 className="text-2xl font-bold mb-4">Edit Profile</h2>

      {/* Username */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
      </div>

      {/* Bio */}
      <div className="mb-4">
        <textarea
          placeholder="Bio"
          rows={3}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
      </div>

      {/* Avatar URL */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Avatar URL</label>
        <input
          type="url"
          placeholder="https://example.com/image.jpg"
          value={avatarUrl}
          onChange={(e) => setAvatarUrl(e.target.value)}
          disabled={loading}
          className="w-full px-4 py-2 border border-gray-300 rounded-md 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {avatarUrl && (
          <img
            src={avatarUrl}
            alt="Avatar preview"
            className="mt-2 w-32 h-32 object-cover rounded-md border"
            onError={(e) => (e.target.style.display = "none")}
          />
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          type="submit"
          className="btn btn-primary px-6 py-2"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save"}
        </button>
        <button
          type="button"
          className="btn btn-muted px-6 py-2"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
