export default function PostContent({ content }) {
  return (
    <article className="prose prose-lg max-w-none">
      <div className="whitespace-pre-line text-gray-800">{content}</div>
    </article>
  );
}
