import { Routes,Route } from "react-router-dom";
import { Home , Login,SignIn,DashBoard,AddPost,PostDetails,Profile,Popular,Categories,SearchPage,UserBlogs,Liked} from "../Pages";


export function AllRoutes() {
  return (
    <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="login" element={<Login/>}/>
        <Route path="signIn" element={<SignIn/>}/>
        <Route path="dashboard" element={<DashBoard/>}/>
        <Route path="profile" element={<Profile/>}/>
        <Route path="addPost" element={<AddPost/>}/>
        <Route path="postDetails/:id" element={<PostDetails/>}/>
        <Route path="popular" element={<Popular/>}/>
        <Route path="categories" element={<Categories/>}/>
        <Route path="search" element={<SearchPage/>}/>
        <Route path="userBlogs" element={<UserBlogs/>}/>
        <Route path="liked" element={<Liked/>}/>
    </Routes>
  )
}
