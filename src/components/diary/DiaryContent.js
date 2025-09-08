import ImageGrid from "./ImageGrid";

export default function DiaryContent({ diary, isExpanded, toggleExpand }) {
  const shouldTruncate = (diary.content || "").length > 200;
  const content =
    isExpanded || !shouldTruncate
      ? diary.content
      : diary.content.slice(0, 200) + "...";

  return (
    <div style={{ padding: "12px 16px" }}>
      <h3 style={{ margin: "0 0 8px 0" }}>{diary.title}</h3>
      <p style={{ margin: 0 }}>
        {content}
        {shouldTruncate && (
          <button
            onClick={() => toggleExpand(diary.id)}
            style={{
              background: "none",
              border: 0,
              color: "#1877f2",
              fontWeight: 600,
              marginLeft: 6,
              cursor: "pointer",
            }}
          >
            {isExpanded ? "See less" : "See more"}
          </button>
        )}
      </p>
      {!!diary.imageUrls?.length && (
        <div style={{ marginTop: 12 }}>
          <ImageGrid imageUrls={diary.imageUrls} />
        </div>
      )}
    </div>
  );
}
