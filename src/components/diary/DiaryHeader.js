import React from "react";
import Image from "next/image";

export default function DiaryHeader({ author, createdAt }) {
  return (
    <div
      style={{
        padding: "12px 16px",
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid #e4e6ea",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          overflow: "hidden",
          marginRight: 12,
          background: "#e4e6ea",
          flexShrink: 0,
        }}
      >
        {author?.avatarUrl ? (
          <Image
            src={author.avatarUrl}
            alt={author.username || "User"}
            width={40}
            height={40}
            style={{ objectFit: "cover" }}
          />
        ) : (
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
            {author?.username?.charAt(0).toUpperCase() || "?"}
          </div>
        )}
      </div>
      <div>
        <div style={{ fontWeight: 600 }}>{author?.username || "Anonymous"}</div>
        <div style={{ fontSize: 13, color: "#65676b" }}>
          {new Date(createdAt).toLocaleString()}
        </div>
      </div>
      <div
        style={{
          marginLeft: "auto",
          fontSize: 30,
          color: "#65676b",
          cursor: "pointer",
          marginBottom: 10,
        }}
      >
        ...
      </div>
    </div>
  );
}
