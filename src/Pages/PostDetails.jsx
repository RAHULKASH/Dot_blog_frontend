import { useParams } from "react-router-dom";
import { useState,useEffect,useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { toast } from "react-toastify";

import { Api } from "../Utils/Api";
import { AuthorCard } from "../Components";

export function PostDetails() {

  const { id } = useParams();

  const [blogData,setBlogData]=useState(null);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(0);
  const [shares, setShares] = useState(0);

  const {token,user,isOpen,setIsOpen}=useContext(AuthContext);

   // Comments state
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  const [showAuthor, setShowAuthor] = useState(false);

  useEffect(()=>{
    Api.get(`api/posts/findById/${id}`)
    .then((response)=>{
      if(response.status===200){
        setBlogData(response.data);
        updateViewCount();
        setLikes(response.data.likeCount);
        setShares(response.data.shareCount);
      }else{
        toast.error("Error"+response.data);
      }
    })
    .catch((error)=>{
      toast.error("Error:", error.response ? error.response.data : error.message);
    });
  },[]);

  useEffect(()=>{

  if(blogData && user)
   Api.get(`api/likes/isLiked/${user.id}/${blogData.id}`)
    .then((response)=>{
      if(response.status===200){
        setLiked(response.data);
      }else{
        toast.error("Error"+response.data);
      }
    })
    .catch((error)=>{
      toast.error("Error:", error.response ? error.response.data : error.message);
    }); 

  },[blogData])

  useEffect(()=>{
    if(blogData){
    Api.get(`api/comments/postsComments/${id}`)
    .then((response)=>{
      if(response.status===200){
        setComments(response.data);
      }
    })
    .catch((error)=>{
       toast.error("Error:", error.response ? error.response.data : error.message);
    });
  }
  },[blogData]);

  const handleAddComment = () => {
    if (newComment.trim() === "") return;

    const newC={
      content:newComment,
      author:user,
      post:blogData.id
    }

    const body = {
      content:newComment,
      user_id:user.id,
      post_id:blogData.id
    };
    
    setComments([...comments, newC]);

    Api.post(`api/comments/addComment`,body)
    .then((response)=>{
      if(response.status===200){
        toast.success("Comment Added");
      }else{
        toast.error("Error"+response.data);
      }
    })
    .catch((error)=>{
      toast.error("Error:", error.response ? error.response.data : error.message);
    });
    setNewComment("");
  };

  //Update View counts
  function updateViewCount() {
  Api.post(`api/posts/updateViewCount/${id}`)
    .then((response) => {
      setBlogData((prev) => ({
        ...prev,
        viewCount: prev.viewCount + 1,
      }));
    })
    .catch((error) => {
      toast.error("Error Occured");
    });
}
  // Like functionality
  const handleLike = () => {
    if (liked) {
      setLikes(likes - 1);
      Api.delete(`api/likes/removeLike/${user.id}/${blogData.id}`)
    .then((response)=>{
      if(response.status===200){
        toast.success(response.data);
      }else{
        toast.error("Error"+response.data);
      }
    })
    .catch((error)=>{
      toast.error("Error:", error.response ? error.response.data : error.message);
    });
    } else {
      setLikes(likes + 1);
      const body={
        user:user,
        post:blogData
      }
      Api.post(`api/likes/addLike`,body)
    .then((response)=>{
      if(response.status===200){
        toast.success("Liked");
      }else{
        toast.error("Error"+response.data);
      }
    })
    .catch((error)=>{
      toast.error("Error:", error.response ? error.response.data : error.message);
    });
    }
    setLiked(!liked);
  };

  // Share functionality (mock)
  const handleShare = async () => {
  // ✅ Increase share count immediately
  setShares((prev) => prev + 1);

  // ✅ Build body for DB/API
  const body = {
    user,
    post: blogData,
  };

  // ✅ Step 1: Trigger share FIRST
  try {
    if (navigator.share) {
      // Ensure valid title & URL
      const shareData = {
        title: blogData?.title || "Blog Post",
        text: "Check out this blog!",
        url: window.location.href,
      };

      await navigator.share(shareData);
      toast.success("Thanks for sharing! 🎉");
    } else {
      // ✅ Fallback for unsupported browsers
      await navigator.clipboard.writeText(window.location.href);
      toast.info("Blog link copied to clipboard! 📋");
    }
  } catch (err) {
    // ✅ Handle errors gracefully
    if (err.name === "AbortError") {
      toast.info("Sharing canceled ❌");
    } else {
      toast.error("Sharing failed — please try again.");
      console.error("Share failed:", err);
    }
  }

  // ✅ Step 2: Log share to your backend (after user interaction)
  try {
    const response = await Api.post("api/shares/addShare", body);
    if (response.status === 200) {
      console.log("Share recorded successfully");
    } else {
      console.error("Error saving share:", response.data);
    }
  } catch (err) {
    console.error("API error while saving share:", err);
  }
};


  return (
    <div className="min-h-screen items-start max-w-8xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 text-base">
      {/* Blog Content */}
      <div className="lg:col-span-2  rounded-2xl  p-6">
        <h1 className="text-3xl font-bold text-orange-500 mb-2">{blogData?blogData.title:""}</h1>
        <p
         onClick={() => setShowAuthor(true)}
         className="text-sm text-gray-500 mt-1 flex items-center pt-2 pb-4">
         {blogData?.author?.profileImageUrl ? (
           <img
              src={blogData.author.profileImageUrl}
              alt="Profile"
              className="size-8 rounded-full mr-4"
           />
           ) : (
             <span className="mr-1">By</span>
            )}

            <span className="font-medium">{blogData?.author?.username || ""}</span>  •{" "}
           {blogData ? new Date(blogData.createdAt).toLocaleDateString() : ""}
        </p>

        <div className=" prose max-w-none mb-6">
          <p className="whitespace-pre-line text-justify">{blogData?blogData.content:""}</p>
        </div>

        {/* Blog Stats + Actions */}
        <div className="flex gap-6 items-center text-gray-700 mb-6">
          <button
            onClick={handleLike}
            className={`px-3 py-1 rounded-lg ${
              liked ? "bg-red-500 text-white" : "bg-gray-200"
            }`}
          >
            👍 {likes} likes
          </button>

          <button
            onClick={handleShare}
            className="px-3 py-1 bg-blue-300 text-white rounded-lg"
          >
            🔗 {shares} Shares
          </button>

          <span>👁 {blogData?blogData.viewCount:""} Views</span>
        </div>

        {/* Tags and Categories */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Tags:</h3>
          <div className="flex gap-2 flex-wrap">
            {blogData?blogData.tagNames.map((tag, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm"
              >
                #{tag}
              </span>
            )):""}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Category : {blogData?blogData.categoryName:""}</h3>
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-yellow-100 max-h-screen rounded-2xl shadow p-6 flex flex-col">
        <h2 className="text-xl font-bold mb-4 text-gray-700">Comments</h2>

        {/* Show comments */}
        <div className="space-y-2 mb-12 overflow-y-auto scroll-smooth pr-4">
          {comments.map((c) => (
            <div
              key={c.id}
              className="  "
            >
              <p className="text-gray-500">
                <span className="font-semibold text-gray-600 text-sm">{c.author.username}: </span>
                {c.content}
              </p>
            </div>
          ))}
        </div>

        {/* Add comment */}
        <div className="flex gap-2 ">
          <input
            type="text"
            placeholder="Write a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="flex-1 w-full sm:w-auto min-w-[120px] border-b rounded-lg px-3 py-2focus:outline-none text-gray-600 text-sm "/>
          <button
            onClick={handleAddComment}
            className="text-white bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:focus:ring-yellow-900"
          >
            Post
          </button>
        </div>
      </div>


      {showAuthor && <AuthorCard author={blogData?blogData.author:""} onClose={() => setShowAuthor(false)} />}

    </div>
  );
}
