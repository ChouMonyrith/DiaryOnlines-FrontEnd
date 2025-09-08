"use client";

import { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import api from "@/lib/api";

import LoadingSpinner from "@/components/LoadingSpinner";
import ErrorAlert from "@/components/ErrorAlert";
import PostHeader from "@/components/post/PostHeader";
import PostContent from "@/components/post/PostContent";
import PostFooter from "@/components/post/PostFooter";
import ActionBar from "@/components/post/ActionBar";

export default function PostPage({ params }) {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPost();
  }, [params.id]);

  async function fetchPost() {
    try {
      setLoading(true);
      const response = await api.get(`/diary/${params.id}`);
      setPost(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching post:", err);
      setError(err.response?.data?.message || err.message);
      if (err.response?.status === 404) {
        notFound();
      }
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!post) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <PostHeader post={post} />
      <PostContent content={post.content} />
      <PostFooter author={post.author} />
      <ActionBar post={post} />
    </div>
  );
}
