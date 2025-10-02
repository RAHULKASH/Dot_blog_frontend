import { useState , useContext } from "react";
import { toast } from "react-toastify";

import { AuthContext } from "./AuthProvider";
import { BlogCard } from "../Components";
import { Search } from "lucide-react"; 
import { Api } from "../Utils/Api";

export const SearchPage = () => {
  const [Blogs,setBlogs]=useState([]);

  const [searchBlogs,setSearchBlogs] = useState("");

  const{token,user,isOpen,setIsOpen}=useContext(AuthContext);


  function handleSubmit(e){
    e.preventDefault();
    if(user){
    Api.get(`api/posts/findBySearch/${searchBlogs}`)
    .then((response)=>{
      if(response.data.length==0){
        toast.info("No result found for your search");
      }else{
        setBlogs(response.data);
        setSearchBlogs("");
      }
    })
    .catch((error)=>{
      toast.error("Error:", error.response ? error.response.data : error.message);
    })
    }else{
    toast.error("Please Login");
    }
  }
    
      return (
        <div className='min-h-screen p-2'>
         <form
      onSubmit={handleSubmit}
      className="flex items-center w-full max-w-md mx-auto bg-white rounded-lg shadow m-8 px-3 py-2"
    >
      <Search className="w-5 h-5 text-gray-400" />
      <input
        type="text"
        placeholder="Search blogs..."
        value={searchBlogs}
        onChange={(e) => setSearchBlogs(e.target.value)}
        className="w-full px-2 py-1 text-gray-700 bg-transparent focus:outline-none"
      />
      <button
        type="submit"
        className="px-4 py-1 bg-orange-400 hover:bg-orange-500 text-white rounded whitespace-nowrap"
      >
        Search
      </button>
    </form>
        <div className=' container p-4 sm:p-8 flex flex-row  gap-8 flex-wrap  w-full'>
    
          {
            Blogs.length!==0 &&
            Blogs.map((blog)=>(
               <BlogCard  key={blog.id} blog={blog}/>
            ))
          }
    
        </div>
        </div>
      )
}
