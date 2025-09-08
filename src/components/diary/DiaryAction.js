import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faThumbsUp, faComment } from "@fortawesome/free-solid-svg-icons";

export default function DiaryActions({ diary, toggleLike, toggleCommentBox }) {
  return (
    <div
      style={{
        padding: "8px 16px",
        borderTop: "1px solid #e4e6ea",
        borderBottom: "1px solid #e4e6ea",
        display: "flex",
        gap: 10,
      }}
    >
      <button
        onClick={() => toggleLike(diary.id)}
        style={{
          background: "none",
          border: 0,
          color: diary.likedByCurrentUser ? "#1877f2" : "#65676b",
          cursor: "pointer",
          fontWeight: 600,
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
        }}
      >
        <FontAwesomeIcon icon={faThumbsUp} />
        <span>Like</span>
      </button>
      <button
        onClick={() => toggleCommentBox(diary.id)}
        style={{
          background: "none",
          border: 0,
          color: "#65676b",
          cursor: "pointer",
          fontWeight: 600,
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
        }}
      >
        <FontAwesomeIcon icon={faComment} />
        <span>Comment</span>
      </button>
    </div>
  );
}
