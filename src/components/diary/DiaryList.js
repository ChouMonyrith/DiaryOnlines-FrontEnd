import DiaryCard from "./DiaryCard";

export default function DiaryList({ diaries, user }) {
  if (diaries.length === 0) {
    return (
      <div className="p-10 text-center bg-gray-50 rounded-xl">
        <h3 className="text-lg font-semibold">No diary entries yet.</h3>
        <p className="text-gray-500">Start writing your first post!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {diaries.map((diary) => (
        <DiaryCard key={diary.id} diary={diary} user={user} />
      ))}
    </div>
  );
}
