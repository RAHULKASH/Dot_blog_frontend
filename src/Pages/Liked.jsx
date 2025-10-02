import { useState,useContext,useEffect } from "react";
import { toast } from "react-toastify";

import { BlogCard } from "../Components";
import { AuthContext } from "./AuthProvider";
import { Api } from "../Utils/Api";


export const Liked = () => {
  const [Blogs,setBlogs]=useState([]);

  const {token,user,open,setIsOpen}=useContext(AuthContext);


  function checkList(data){
    if(data.length===0)
      toast.error("Empty List");
  }

   useEffect(()=>{
      Api.get(`api/likes/userLikes/${user?user.id:""}`)
      .then((response)=>{
          if(response.data.length!=0){
          setBlogs(response.data);
          checkList(response.data);
        }else{
          toast.info("No Liked Blogs available");
        }
      })
      .catch((error)=>{
        toast.error("Error:", error.response ? error.response.data : error.message);
      })
    },[])
  
    return (
      <div className='min-h-screen container p-4 py-16 sm:py-16 sm:p-8 flex flex-row  gap-8 flex-wrap  w-full'>
  
        {
          Blogs.length !== 0 ? 
          Blogs.map((blog)=>(
             <BlogCard key={blog.id} blog={blog}/>
          )):
          <p className="text-2xl w-full text-orange-500 font-semibold text-center">Liked blogs not found</p>
        }
  
      </div>
    )
}
