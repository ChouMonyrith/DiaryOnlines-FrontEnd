export default function PostFooter({ author }) {
  return (
    <footer className="mt-12 pt-8 border-t border-gray-200">
      <div className="flex items-center">
        <div className="flex-shrink-0 mr-4">
          {author?.avatarUrl ? (
            <div className="h-10 w-10 rounded-full overflow-hidden">
              <img
                src={author.avatarUrl}
                alt={author.username || "Author"}
                width={40}
                height={40}
                className="object-cover"
              />
            </div>
          ) : (
            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-600 font-medium">
                {author?.username?.charAt(0)?.toUpperCase() || "?"}
              </span>
            </div>
          )}
        </div>
        <div>
          <p className="font-semibold text-gray-900">
            Written by {author?.username || "Anonymous"}
          </p>
        </div>
      </div>
    </footer>
  );
}
