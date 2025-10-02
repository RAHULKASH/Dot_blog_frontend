import { useState } from "react";
import { Eye, Heart, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { AuthorCard } from "./";

export const BlogCard = ({ blog }) => {

  const [showAuthor, setShowAuthor] = useState(false);

  const navigate=useNavigate();

  function handleView(e){
    e.preventDefault();

    navigate(`/postDetails/${blog.id}`)
  }


  return (
    <div className="bg-orange-100 max-h-96 shadow-md rounded-2xl p-6 w-full max-w-sm flex flex-col justify-between ">
      <h2 className="text-xl font-bold text-orange-800 font-handlee pb-2">{blog.title}</h2>

        <div  
        onClick={() => setShowAuthor(true)}
        class="flex items-center gap-4"
        >
          {blog.author.profileImageUrl ? (
          <img
           src={blog.author.profileImageUrl}
           alt="Profile"
           className="size-9 rounded-lg "
          />
          ) : (
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-8">
           <path d="M10 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.465 14.493a1.23 1.23 0 0 0 .41 1.412A9.957 9.957 0 0 0 10 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 0 0-13.074.003Z" />
           </svg>
         )}
            <div class="text-gray-600 text-[16px]">
              <div>{blog.author.username}</div>
            <div class="text-xs text-gray-500 dark:text-gray-400">{new Date(blog.createdAt).toLocaleDateString()}</div>
            </div>
        </div>

      <p className="text-sm text-orange-600 py-4">{blog.categoryName}</p>
      <p className="text-gray-700 mb-4 text-sm">{blog.content.length > 150 
    ? blog.content.substring(0, 150) + "..." 
    : blog.content}</p>

      <div className="flex justify-between items-center text-gray-600 mb-4">
        <span className="flex items-center gap-1">
          <Eye className="w-4 h-4" /> {blog.viewCount}
        </span>
        <span className="flex items-center gap-1">
          <Heart className="w-4 h-4" /> {blog.likeCount}
        </span>
        <span className="flex items-center gap-1">
          <Share2 className="w-4 h-4" /> {blog.shareCount}
        </span>
      </div>

      <button 
      onClick={handleView}
      className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-xl font-medium transition"
      >
        View More
      </button>


      {showAuthor && <AuthorCard author={blog?blog.author:""} onClose={() => setShowAuthor(false)} />}


    </div>
  );
};


