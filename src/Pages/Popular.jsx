import { useState , useEffect,useContext } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import { BlogCard } from "../Components";
import {Api} from "../Utils/Api";
import { AuthContext } from "./AuthProvider";


export const Popular = () => {

  const [popularBlogs,setPopularBlogs]=useState([]);

  const navigate=useNavigate();

  const {token,user,isOpen,setIsOpen}=useContext(AuthContext);

  useEffect(()=>{

    Api.get("api/posts/popular")
    .then((response)=>{
        if(response.data.length==0){
        toast.info("No blog available");
      }else{
        setPopularBlogs(response.data);
      }
    })
    .catch((error)=>{
      toast.error("Error:", error.response ? error.response.data : error.message);
    })
  },[])

  return (
    <div className='min-h-screen p-4 py-16 sm:py-8  sm:p-8 flex flex-row  gap-8 flex-wrap   w-full'>

      {
        popularBlogs.length !== 0 && 
        popularBlogs.map((blog)=>(
           <BlogCard key={blog.id} blog={blog}/>
        ))
      }

    </div>
  )
}
