import { useState , useEffect , useContext } from 'react';

import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom'

import { AuthContext } from './AuthProvider';
import { BlogCard } from '../Components';
import { Api } from '../Utils/Api';


export const UserBlogs = () => {

  const navigate =useNavigate();

  const [Blogs,setBlogs]=useState([]);

  const {token,user,isOpen,setIsOpen} = useContext(AuthContext);

  useEffect(()=>{
    Api.get(`api/posts/autherPost/${user?user.id:""}`)
    .then((response)=>{
      if(response.data.length==0){
        toast.info("Empty : No blog posted");
        
      }else{
        setBlogs(response.data);
      }
    })
    .catch((error)=>{
      toast.error(error);
    })
  },[])


  function handleAdd(e){
    e.preventDefault();

    navigate("/addPost");

  }

  return (
    <div className='min-h-screen w-full flex flex-col justify-between  p-2'>
      <div className='flex flex-row p-4 py-16 sm:py-16 sm:p-8 gap-8 flex-wrap  w-full'>

      {
        Blogs.length!==0 ?
        Blogs.map((blog)=>(
           <BlogCard key={blog.id} blog={blog}/>
        )):<p className='text-2xl text-orange-500 w-full font-semibold text-center'>Add some blogs</p>
      }

    </div>

      <div className='flex flex-row justify-end p-4 sm:p-8'>
        <button 
        onClick={handleAdd}
        type="button" 
        className="text-white bg-gradient-to-br from-pink-500 to-orange-400 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-pink-200  font-medium rounded-lg text-sm px-6 py-3 text-center me-2 mb-2"
        >
          Add Blog
        </button>
      </div>
    </div>
  )
}
