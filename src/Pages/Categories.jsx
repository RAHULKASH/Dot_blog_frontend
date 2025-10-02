import { useState , useEffect ,useContext} from "react";
import { toast } from "react-toastify";

import { BlogCard } from "../Components";
import { Api } from "../Utils/Api";
import { AuthContext } from "./AuthProvider";


export const Categories = () => {

const [categories,setCategories] = useState([])

const [blogs,setBlogs]=useState([]);
  
const [category,setCetegory]=useState(null);

const {token,user,isOpen,setIsOpen}=useContext(AuthContext);


useEffect(()=>{
  Api.get("api/categories/findAll")
  .then((response)=>{
    if(response.status===200){
        setCategories(response.data);
    }else{
      toast.error("Error"+response.data);
    }
  })
  .catch((error)=>{
       toast.error("Error:", error.response ? error.response.data : error.message);
  })
},[])

  function handleCategory(category){
    
    Api.get(`api/posts/findByCategory/${category.id}`)
    .then((response)=>{
      if(response.status===200){
        setBlogs(response.data);
      }else{
        toast.error("Error"+response.data);
      }
    })
    .catch((error)=>{
      toast.error("Error:", error.response ? error.response.data : error.message);
    })

  }

  return (
    <div className='min-h-screen p-8'>
      <div className='gap-4 flex flex-row w-full  overflow-x-auto scrollbar-off'>
        {
          categories && categories.map((category)=>(
            <button 
            key={category.id}
            onClick={()=>handleCategory(category)}
            className="whitespace-nowrap  relative inline-flex items-center justify-center p-0.5 mb-2 me-2 w-full text-sm font-medium text-gray-600 rounded-lg group bg-gradient-to-br from-yello-500 to-orange-400 group-hover:from-pink-500 group-hover:to-orange-400 hover:text-white  focus:outline-none  ">
              <span className="relative w-full px-5 py-2.5 transition-all ease-in duration-75  bg-white dark:bg-gray-900 rounded-md group-hover:bg-transparent group-hover:dark:bg-transparent">
              {category.name}
              </span>
            </button>
          ))
        }
      </div>

      <div className='container pt-8 pb-8 flex flex-row  gap-8 flex-wrap w-full'>
      
            {
              blogs.length !==0 &&
              blogs.map((blog)=>(
                 <BlogCard key={blog.id} blog={blog}/>
              ))
            }
      
          </div>
    </div>
  )
}
