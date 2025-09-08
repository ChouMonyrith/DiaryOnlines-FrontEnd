export default function PostHeader({ post }) {
  return (
    <header className="mb-12">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
        {post.title}
      </h1>

      {/* Author Info */}
      <div className="flex items-center mb-8">
        <div className="flex-shrink-0 mr-4">
          {post.author?.avatarUrl ? (
            <div className="h-12 w-12 rounded-full overflow-hidden">
              <img
                src={post.author.avatarUrl}
                alt={post.author.username || "Author"}
                width={48}
                height={48}
                className="object-cover"
              />
            </div>
          ) : (
            <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center">
              <span className="text-gray-600 font-medium text-lg">
                {post.author?.username?.charAt(0)?.toUpperCase() || "?"}
              </span>
            </div>
          )}
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-900">
            {post.author?.username || "Anonymous"}
          </p>
          <p className="text-gray-600">
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Cover Image */}
      {post.imageUrls && post.imageUrls.length > 0 && (
        <div className="rounded-xl overflow-hidden mb-8">
          <div className="relative h-96 w-full">
            <img
              src={post.imageUrls[0]}
              alt={post.title}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
