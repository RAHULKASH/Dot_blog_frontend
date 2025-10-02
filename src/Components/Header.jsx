import { useState , useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';

import { Login } from '../Pages';
import { AuthContext } from '../Pages/AuthProvider';


export function Header() {

const {token,user ,isOpen,setIsOpen , setToken}=useContext(AuthContext); 
const [dropdownOpen, setDropdownOpen] = useState(false);
const [horizontalBar,setHorizontalBar]=useState(false);

const navigate=useNavigate();

const openPopup = () => setIsOpen(true);
const closePopup = () => setIsOpen(false);

const navClass = (isActive) =>`${isActive ? "text-orange-600" : "text-orange-400"} hover:text-orange-600 py-2 pr-4 pl-3  rounded lg:bg-transparent lg:p-0`;


function handleTab(){
  setHorizontalBar(!horizontalBar);
 if(!user){
    toast.error("Please Login");
    openPopup();
 }
}

function handleLogout(){
  setToken("");
  localStorage.clear();
  toast.success("Logged Out");
  setDropdownOpen(false);
  closePopup();
  navigate("/");
}

  return (
    <header>
    <nav className="bg-orange-100 border-gray-200 px-4 lg:px-6 py-2.5 items-center">
        <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
            <NavLink to={"/"} className="flex items-center">
                <img src="src\assets\Icon.png" className="sm:mr-3  mr-1 rounded-full h-12" alt="Flowbite Logo" />
                <span className="self-center text-xl font-semibold whitespace-nowrap text-red-400">Dot Blogs</span>
            </NavLink>
            <div className="flex items-center lg:order-2">

    {!user ? (
        <>
          <button
            onClick={openPopup}
            className="px-6 py-2 bg-orange-400 text-white rounded hover:bg-orange-500 transition"
          >
            Login
          </button>
          <Login isOpen={isOpen} onClose={closePopup} />
        </>
      ) : (
        <div className="relative">
          {/* User button (toggles dropdown) */}
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="bg-orange-400 text-white rounded-full border-3 border-orange-500 hover:bg-orange-500 transition"
          >
            {!user.profileImageUrl?
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="size-8">
            <path d="M10 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.465 14.493a1.23 1.23 0 0 0 .41 1.412A9.957 9.957 0 0 0 10 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 0 0-13.074.003Z" />
            </svg>:
            <img src={user.profileImageUrl} alt="Profile" className="size-8 rounded-full " />
            }
          </button>

          {/* Dropdown menu */}
          {dropdownOpen && (
            <div className="z-2 absolute right-0 mt-2 shadow-xl text-white bg-gradient-to-br from-pink-400 to-orange-400 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-pink-200 dark:focus:ring-pink-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">
              <NavLink
                to="/profile"
                className=""
                onClick={() => setDropdownOpen(false)}
              >
                Profile
              </NavLink>
              <button
                onClick={handleLogout}
                className="cursor-pointer  px-4 py-2 "
              >
                Logout
              </button>
            </div>
          )}
        </div>
      )} 

    <button onClick={()=>setHorizontalBar(!horizontalBar)} data-collapse-toggle="mobile-menu-2" type="button" className="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 " aria-controls="mobile-menu-2" aria-expanded="false">
        <span className="sr-only">Open main menu</span>
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
        <svg className="hidden w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"></path></svg>
    </button>
    </div>
            {
            <div className={`${!horizontalBar?"max-lg:hidden":""} justify-between items-center w-full lg:flex lg:w-auto lg:order-1" id="mobile-menu-2`}>
                <ul className="flex ml-8 gap-2 lg:gap-0 pb-3 lg:pb-0 flex-col mt-6 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                    <li>
                        <NavLink  to="/" end className={({ isActive }) => navClass(isActive)} >Home</NavLink>
                    </li>
                    <li onClick={handleTab}>
                        <NavLink  to={user?'/popular':'/'} className={({ isActive }) => navClass(isActive)} >Popular</NavLink>
                    </li>
                    <li onClick={handleTab}>
                        <NavLink  to={user?"/categories":"/"} className={({ isActive }) => navClass(isActive)}>Categories</NavLink>
                    </li>
                    <li onClick={handleTab}>
                        <NavLink  to={user?"/userBlogs":"/"} className={({ isActive }) => navClass(isActive)}>Your Blog</NavLink>
                    </li>
                    <li onClick={handleTab}>
                        <NavLink  to={user?"/liked":"/"} className={({ isActive }) => navClass(isActive)}>Liked blogs</NavLink>
                    </li>
                    <li onClick={handleTab}>
                        <NavLink  to={user?"/search":"/"} className={({ isActive }) => navClass(isActive)}>Search</NavLink>
                    </li>
                </ul>
            </div>
            }
        </div>
    </nav>
</header>
  )
}


