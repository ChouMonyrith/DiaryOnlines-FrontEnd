import React from "react";
import LikeButton from "./LikeButton";
import { useState, useEffect } from "react";
import CommentForm from "./CommentForm";
import CommentList from "./CommentList";
import api from "@/lib/api";

export default function ActionBar({ post }) {
  const [comments, setComments] = useState(post.comments || []);
  const [loading, setLoading] = useState(false);

  // Fetch comments from server
  const fetchComments = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/diary/${post.id}/comments`);
      setComments(response.data);
    } catch (error) {
      console.error("Error fetching comments:", error);
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch and setup polling
  useEffect(() => {
    // Fetch comments immediately
    fetchComments();
    
    // Set up polling interval (every 5 seconds)
    const intervalId = setInterval(fetchComments, 5000);
    
    // Clean up interval on component unmount
    return () => clearInterval(intervalId);
  }, [post.id]);

  const handleCommentAdded = (newComment) => {
    // Add the new comment to the beginning of the list
    setComments((prevComments) => [newComment, ...prevComments]);
    setTimeout(fetchComments, 1000);
  };

  return (
    <div className="mt-6 border-t pt-4">
      <div className="flex gap-6 mb-4">
        <LikeButton
          postId={post.id}
          initialCount={post.likeCount}
          initialLiked={post.likedByCurrentUser}
        />
      </div>

      <CommentForm postId={post.id} onCommentAdded={handleCommentAdded} />
      <div className="mt-4">
        <CommentList comments={comments} />
      </div>
    </div>
  );
}
