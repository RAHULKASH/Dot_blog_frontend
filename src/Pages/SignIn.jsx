import { useState ,useContext } from "react";
import { toast } from "react-toastify";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

import { AuthContext } from './AuthProvider';

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

const baseUrl = import.meta.env.VITE_API_PATH;



export function SignIn() {

  const navigate=useNavigate();

  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  

  const {setIsOpen}=useContext(AuthContext);


const handleSubmit = async (e) => {
e.preventDefault();
let imageUrl=null;
try{
  if (profileImage) {
    const formData = new FormData();
    formData.append("file", profileImage);
    formData.append("upload_preset", uploadPreset); // replace with your preset name

    // Upload directly to Cloudinary
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );
    const data = await res.json();
    imageUrl=data.secure_url;
  }
  saveUser(imageUrl);
}catch(error){
 toast.error("File not Uploaded");
}
}

const saveUser = async (imageUrl) => {
const body={
        username,email,password,bio,profileImageUrl:imageUrl
}
 console.log(body);
   axios.post(`${baseUrl}/api/users/register`, body)
   .then((response) => {
      if(response.status===200){
       toast.success("Your Account is created");
       setIsOpen(true); 
       navigate("/")
      }else{
        toast.error(response.body);
      }
    })
  .catch((error) => {
      toast.error("Error:", error.response ? error.response.data : error.message);
    }); 
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-orange-50 p-4">
      <div className="bg-white rounded-xl shadow-lg grid grid-cols-1 md:grid-cols-2 max-w-4xl w-full overflow-hidden">
        
        {/* Left side: Testimonial with image preview */}
        <div className="bg-orange-100 p-8 flex flex-col items-center justify-between text-center">
          <div className="w-full flex flex-col items-center justify-center">
          {profileImage ? (
            <img
              src={URL.createObjectURL(profileImage)}
              alt="Profile Preview"
              className="w-36 h-36 rounded-full object-cover mb-4 border-4 border-orange-300"
            />
          ) : (
            <div className="w-36 h-36 rounded-full bg-orange-300 flex items-center justify-center text-orange-700 text-2xl mb-4">
              ?
            </div>
          )}
          <div className="mb-4 text-orange-700 text-[12px] ">
            <span className="text-orange-500 text-lg">{username?username:""}</span> <br />
            {email?email:""}
          </div>
          <p className="italic text-orange-700 mb-4 text-[12px]">
            {bio?bio:""}
          </p>
          </div>
          <p className="text-orange-600 text-xs">{new Date().toLocaleString()}</p>
        </div>

        {/* Right side: Registration form */}
        <div className="p-8">
          <h2 className="text-2xl font-bold text-orange-700 mb-6 text-center">
            Create your account
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-orange-600 mb-1">Name</label>
              <input
                type="text "
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-300 text-orange-400"
                required
              />
            </div>
            <div>
              <label className="block text-orange-600 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-300 text-orange-400"
                required
              />
            </div>
            <div>
              <label className="block text-orange-600 mb-1">Bio</label>
              <input
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-300 text-orange-400"
                required
              />
            </div>
            <div>
              <label className="block text-orange-600 mb-1">Password</label>
              <input
                type="password"
                value={password}
                minLength={8}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-300 text-orange-400"
                required
              />
            </div>
            <div>
              <label className="block text-orange-600 mb-1">Profile Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setProfileImage(e.target.files[0])}
                className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-300 text-orange-400 text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition"
            >
              Register
            </button>
    
          </form>
        </div>
      </div>
    </div>
  );
}
