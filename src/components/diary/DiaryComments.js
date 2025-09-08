import React from "react";
import Comment from "../post/CommentList";

export default function DiaryComments({
  diary,
  list,
  hasMore,
  newComment,
  setNewComment,
  submitComment,
}) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitComment(diary.id);
    }
  };

  return (
    <div style={{ padding: "0 16px 16px" }}>
      <div style={{ marginBottom: 12 }}>
        {list.map((comment) => (
          <Comment
            key={comment.id}
            authorName={comment?.authorName || "User"}
            authorAvatarUrl={
              comment.author?.avatarUrl || comment.avatarUrl || ""
            }
            content={comment.content}
            createdAt={comment.createdAt}
          />
        ))}

        {hasMore && (
          <div style={{ textAlign: "center", margin: "8px 0" }}>
            <button
              className="btn btn-muted"
              style={{ fontSize: 14, padding: "4px 8px" }}
            >
              View more comments
            </button>
          </div>
        )}
      </div>

      {/* Add comment form */}
      <div style={{ display: "flex", gap: 10 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            backgroundColor: "#e4e6ea",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold",
              color: "#65676b",
            }}
          >
            U
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <textarea
            value={newComment[diary.id] || ""}
            onChange={(e) =>
              setNewComment((prev) => ({
                ...prev,
                [diary.id]: e.target.value,
              }))
            }
            onKeyDown={handleKeyDown}
            placeholder="Write a comment..."
            style={{
              width: "100%",
              padding: "8px 12px",
              borderRadius: 18,
              border: "1px solid #e4e6ea",
              resize: "none",
              fontSize: 14,
              minHeight: 36,
              maxHeight: 100,
            }}
            rows={1}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginTop: 8,
            }}
          >
            <button
              className="btn btn-primary"
              onClick={() => submitComment(diary.id)}
              disabled={!(newComment[diary.id] || "").trim()}
              style={{ padding: "4px 12px", fontSize: 14 }}
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
