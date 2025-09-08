"use client";

import Image from "next/image";

export default function ProfileHeader({ user }) {
  return (
    <div className="border-b pb-6 mb-8 flex items-center gap-4">
      {user.avatarUrl ? (
        <div className="w-32 h-32 rounded-full overflow-hidden">
          <Image
            src={user.avatarUrl}
            alt={user.username}
            width={800}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-gray-600 font-medium text-3xl">
            {user.username?.charAt(0)?.toUpperCase() || "U"}
          </span>
        </div>
      )}
      <div>
        <h1 className="text-2xl font-bold">{user.username}</h1>
        <p className="text-gray-600">{user.bio}</p>
      </div>
    </div>
  );
}
