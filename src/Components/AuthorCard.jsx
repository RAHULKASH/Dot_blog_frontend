

export const AuthorCard = ({ author, onClose }) => {

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur-sm bg-black/30">
      {/* Card Container */}
      <div className="bg-white shadow-2xl rounded-2xl p-6 w-full max-w-sm transform transition-all duration-300 scale-100 hover:scale-105 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 transition"
        >
          ✕
        </button>

        {/* Profile Image */}
        <div
         onClick={() => setShowAuthor(true)}
         className="flex flex-col items-center text-center space-y-3"
        >
          {author?.profileImageUrl ? (
            <img
              src={author.profileImageUrl}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-4 border-orange-200 shadow-md"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 border-4 border-orange-200 shadow-md">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-10 h-10"
              >
                <path d="M10 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.465 14.493a1.23 1.23 0 0 0 .41 1.412A9.957 9.957 0 0 0 10 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 0 0-13.074.003Z" />
              </svg>
            </div>
          )}

          {/* Author Info */}
          <div>
            <h2 className="text-xl py-1 font-semibold text-gray-800">{author?.username}</h2>
            <p className="text-[12px] text-gray-500 pb-2">
              Joined on {new Date(author?.createdAt).toLocaleDateString()}
            </p>
            {author?.bio && (
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                {author.bio}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
