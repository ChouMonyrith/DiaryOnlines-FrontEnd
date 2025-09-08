"use client";
import { useState, useEffect } from "react";
import api from "@/lib/api";
import Profile from "@/components/profile/Profile";
import DiaryForm from "@/components/diary/DiaryForm";
import DiaryList from "@/components/diary/DiaryList";
import EditProfileForm from "@/components/profile/EditProfileForm";

export default function MyDiariesPage() {
  const [diaries, setDiaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editProfile, setEditingProfile] = useState(false);

  useEffect(() => {
    fetchUser();
    fetchDiaries();
  }, []);

  async function fetchUser() {
    try {
      const res = await api.get("/users/me");
      setUser(res.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }

  async function fetchDiaries() {
    try {
      const res = await api.get("/diary");
      setDiaries(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreateDiary({
    title,
    content,
    isPublic,
    selectedImages,
  }) {
    try {
      setUploading(true);

      let imageUrls = [];
      if (selectedImages?.length > 0) {
        const uploads = await Promise.all(
          selectedImages.map(async (file) => {
            const formData = new FormData();
            formData.append("file", file);
            const res = await api.post("/upload", formData, {
              headers: { "Content-Type": "multipart/form-data" },
            });
            return res.data.url;
          })
        );
        imageUrls = uploads;
      }

      const diaryData = { title, content, publicEntry: isPublic, imageUrls };
      const res = await api.post("/diary", diaryData);

      if (res.status === 200 || res.status === 201) {
        setDiaries((prev) => [res.data, ...prev]);
        setShowForm(false);
      } else {
        console.warn("Unexpected status:", res.status);
        setDiaries((prev) => [res.data, ...prev]);
        setShowForm(false);
      }
    } catch (err) {
      console.error("Error creating diary:", err);
      if (err.response?.data) {
        setDiaries((prev) => [err.response.data, ...prev]);
        setShowForm(false);
      }
      alert(
        `Error: ${err.response?.data?.message || err.message} (Status: ${
          err.response?.status
        })`
      );
    } finally {
      setUploading(false);
    }
  }

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">Error: {error}</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 bg-white rounded-lg shadow-md">
      <Profile user={user} />

      {/* Hide buttons when form is open */}
      {!showForm && !editProfile && (
        <div className="flex flex-col-reverse md:flex-row md:items-center gap-4 mx-auto align-middle justify-center mt-4 mb-8">
          <button
            className="btn btn-outline-primary"
            onClick={() => setEditingProfile(true)}
          >
            Edit Profile
          </button>
          <button
            className="btn btn-outline-primary"
            onClick={() => setShowForm(true)}
          >
            + Create New Diary Entry
          </button>
        </div>
      )}

      {editProfile && !showForm && (
        <EditProfileForm
          user={user}
          onProfileUpdated={(updateUser) => {
            setUser(updateUser);
            setEditingProfile(false);
          }}
          onCancel={() => setEditingProfile(false)}
        />
      )}

      {/* Full width Diary Form */}
      {showForm && (
        <div className="w-full mt-4">
          <DiaryForm
            onSubmit={handleCreateDiary}
            uploading={uploading}
            onCancel={() => setShowForm(false)}
          />
        </div>
      )}

      {/* Show diary list only when form is not open */}
      {!showForm && (
        <div>
          <DiaryList className="cursor-pointer" diaries={diaries} user={user} />
        </div>
      )}
    </div>
  );
}
