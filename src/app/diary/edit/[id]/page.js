"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "@/lib/api";

export default function EditDiaryPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // diary fields
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [tags, setTags] = useState("");
  const [link, setLink] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  useEffect(() => {
    if (id) fetchDiary();
  }, [id]);

  async function fetchDiary() {
    try {
      setLoading(true);
      const res = await api.get(`/diary/${id}`);
      const d = res.data;

      setTitle(d.title || "");
      setContent(d.content || "");
      setIsPublic(!!d.publicEntry);
      setTags(Array.isArray(d.tags) ? d.tags.join(", ") : d.tags || "");
      setLink(d.link || "");
      setImageUrl(d.imageUrl || "");
      setVideoUrl(d.videoUrl || "");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }

  async function save() {
    try {
      await api.put(`/diary/${id}`, {
        title,
        content,
        publicEntry: isPublic,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean), // convert string -> array
        link,
        imageUrl,
        videoUrl,
      });
      router.push("/diary");
    } catch (err) {
      alert(err.response?.data?.message || err.message);
    }
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: "crimson" }}>{error}</div>;

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "40px auto",
        padding: 24,
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          marginBottom: 24,
          fontWeight: 600,
          fontSize: 24,
        }}
      >
        Edit Diary
      </h2>

      {/* Title */}
      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="title"
          style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
        >
          Title
        </label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Diary title"
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 16,
          }}
        />
      </div>

      {/* Content */}
      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="content"
          style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
        >
          Content
        </label>
        <textarea
          id="content"
          rows={10}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your diary entry..."
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 15,
            resize: "vertical",
            minHeight: 200,
          }}
        />
      </div>

      {/* Public */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 16,
        }}
      >
        <input
          type="checkbox"
          id="isPublic"
          checked={isPublic}
          onChange={(e) => setIsPublic(e.target.checked)}
        />
        <label htmlFor="isPublic" style={{ fontWeight: 500 }}>
          Public
        </label>
      </div>

      {/* Tags */}
      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="tags"
          style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
        >
          Tags (comma separated)
        </label>
        <input
          id="tags"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
          placeholder="e.g. travel, food, diary"
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 15,
          }}
        />
      </div>

      {/* Link */}
      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="link"
          style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
        >
          Link
        </label>
        <input
          id="link"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="http://example.com"
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 15,
          }}
        />
      </div>

      {/* Image URL */}
      <div style={{ marginBottom: 16 }}>
        <label
          htmlFor="imageUrl"
          style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
        >
          Image URL
        </label>
        <input
          id="imageUrl"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="http://example.com/image.jpg"
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 15,
          }}
        />
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Preview"
            style={{ marginTop: 8, maxWidth: "100%", borderRadius: 8 }}
          />
        )}
      </div>

      {/* Video URL */}
      <div style={{ marginBottom: 20 }}>
        <label
          htmlFor="videoUrl"
          style={{ display: "block", marginBottom: 6, fontWeight: 500 }}
        >
          Video URL
        </label>
        <input
          id="videoUrl"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="http://youtube.com/..."
          style={{
            width: "100%",
            padding: "8px 12px",
            borderRadius: 6,
            border: "1px solid #ccc",
            fontSize: 15,
          }}
        />
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
        <button
          onClick={save}
          style={{
            padding: "8px 20px",
            borderRadius: 6,
            border: "none",
            background: "#2563eb",
            color: "#fff",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Save
        </button>
        <button
          onClick={() => router.back()}
          style={{
            padding: "8px 20px",
            borderRadius: 6,
            border: "1px solid #ccc",
            background: "#f3f4f6",
            color: "#222",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
