"use client";

export default function CommentList({ comments }) {
  if (!comments || comments.length === 0) {
    return <div className="text-gray-500 text-sm italic">No comments yet.</div>;
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment.id} className="flex items-start space-x-3">
          {/* Avatar */}
          <div className="flex-shrink-0">
            {comment.author?.avatarUrl ? (
              <img
                src={comment.author.avatarUrl}
                alt={comment.author.username || "User"}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-600 font-medium">
                  {comment.authorName?.charAt(0)?.toUpperCase() || "?"}
                </span>
              </div>
            )}
          </div>

          {/* Comment Content */}
          <div className="bg-gray-50 rounded-lg px-4 py-2 shadow-sm w-full">
            <p className="font-semibold text-gray-800">
              {comment.authorName || "Anonymous"}
            </p>
            <p className="text-gray-700 text-sm whitespace-pre-line">
              {comment.content}
            </p>
            <span className="text-xs text-gray-400">
              {new Date(comment.createdAt).toLocaleString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
