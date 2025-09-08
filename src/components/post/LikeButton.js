"use client";

import { useState } from "react";
import api from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

export default function LikeButton({ postId, initialLiked, initialCount }) {
  const [liked, setLiked] = useState(initialLiked);
  const [count, setCount] = useState(initialCount);

  async function toggleLike() {
    try {
      if (liked) {
        await api.post(`/diary/${postId}/unlike`);
        setCount((c) => c - 1);
      } else {
        await api.post(`/diary/${postId}/like`);
        setCount((c) => c + 1);
      }
      setLiked(!liked);
    } catch (err) {
      console.error("Failed to toggle like", err);
    }
  }

  return (
    <button
      onClick={toggleLike}
      className={`flex items-center gap-1 ${
        liked ? "text-red-500" : "text-gray-600"
      }`}
    >
      <FontAwesomeIcon icon={faHeart} className="h-5 w-5" />
      <span>{count}</span>
    </button>
  );
}
