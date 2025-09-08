import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import api from "@/lib/api";

export default function DiaryCard({ diary, user }) {
  const router = useRouter();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const [dropdownStyle, setDropdownStyle] = useState({});

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Calculate dropdown position to ensure it's always visible
  useEffect(() => {
    if (showDropdown && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const dropdownHeight = 80; // Approximate height of dropdown
      const dropdownWidth = 192; // Width of dropdown (w-48 = 12rem = 192px)

      // Calculate position to keep dropdown within viewport
      let top, left;

      // Position vertically
      if (rect.bottom + dropdownHeight > window.innerHeight) {
        // Not enough space below, position above
        top = rect.top - dropdownHeight;
      } else {
        // Enough space below, position below
        top = rect.bottom;
      }

      // Position horizontally
      if (rect.right > window.innerWidth) {
        // Not enough space to the right, position to the left
        left = rect.left - dropdownWidth + rect.width;
      } else {
        // Enough space to the right
        left = rect.left;
      }

      setDropdownStyle({
        position: "fixed",
        top: `${top}px`,
        left: `${left}px`,
        width: `${dropdownWidth}px`,
        zIndex: 50,
      });
    }
  }, [showDropdown]);

  const handleEdit = () => {
    router.push(`/diary/edit/${diary.id}`);
    setShowDropdown(false);
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this diary entry?")) {
      try {
        await api.delete(`/diary/${diary.id}`);
        // Reload the page to reflect the deletion
        window.location.reload();
      } catch (err) {
        alert(
          "Failed to delete diary entry: " +
            (err.response?.data?.message || err.message)
        );
      }
    }
    setShowDropdown(false);
  };

  // Check if the current user is the author of the diary
  const isAuthor =
    diary.authorId === user.id ||
    diary.author?.id === user.id ||
    diary.userId === user.id;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="h-48 w-full relative">
        {diary.imageUrls?.length > 0 ? (
          <Image
            src={diary.imageUrls[0]}
            alt={diary.title}
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
            <span className="text-white text-4xl font-bold">
              {diary.title?.charAt(0)?.toUpperCase() || "D"}
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <h2
          className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:underline cursor-pointer"
          onClick={() => router.push(`/post/${diary.id}`)}
        >
          {diary.title}
        </h2>
        <p className="text-gray-600 mb-4 line-clamp-3">
          {diary.content?.substring(0, 150)}
          {diary.content?.length > 150 ? "..." : ""}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {user.avatarUrl ? (
              <Image
                src={user.avatarUrl}
                alt={user.username || "Author"}
                width={40}
                height={40}
                className="h-10 w-10 rounded-full object-cover"
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-600 font-medium">
                  {user.username?.charAt(0)?.toUpperCase() || "?"}
                </span>
              </div>
            )}
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">
                {user.username || "Anonymous"}
              </p>
              <p className="text-xs text-gray-500">
                {new Date(diary.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
          </div>

          {/* Ellipsis dropdown button */}
          {isAuthor && (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDropdown(!showDropdown);
                }}
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                  />
                </svg>
              </button>

              {/* Dropdown menu */}
              {showDropdown && (
                <div
                  style={dropdownStyle}
                  className="bg-white rounded-md shadow-lg py-1 border border-gray-200"
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit();
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete();
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
