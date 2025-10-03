import { useState,useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { AuthContext } from "./AuthProvider";

const baseUrl = import.meta.env.VITE_API_PATH;



export const Login = ({ isOpen, onClose }) => {

  const navigate=useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const {setToken}=useContext(AuthContext);


  if (!isOpen) return null;


const handleSubmit = (e) => {
    e.preventDefault();
    const body={
        email,password
    }

   axios.post(`${baseUrl}/api/users/login`, body ,{
   withCredentials: true,
   headers: {
    "Content-Type": "application/json"
   }
  })
  .then((response) => {
    if (response.status === 200) {
      localStorage.setItem("token", response.data);
      setToken(response.data);
      toast.success("You are Logged In");
      
      navigate("/");
    } 
  })
  .catch((error) => {
    toast.error("Login failed: Invalid Credentials");
  });
  };


  return (
    <div className="fixed inset-0  bg-opacity-20 backdrop-blur-md flex justify-center items-center z-50">
      <div className="bg-white  rounded-xl shadow-lg p-8 w-full max-w-md">
        <div className="w-full flex flex-row justify-end">
        <button
          onClick={onClose}
          className="text-orange-400 hover:text-orange 500 text-xl "
        >
          X
        </button>
        </div>
        <div className="text-center mb-6">
          <div className="inline-block bg-orange-200 p-3 rounded-full mb-4">
            <svg
              className="w-8 h-8 text-orange-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M10 2a8 8 0 100 16 8 8 0 000-16z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-orange-700">
            Log in to your account
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-300 placeholder-orange-400 text-orange-400"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-300 placeholder-orange-400 text-orange-400"
            required
          />
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2 text-orange-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={() => setRemember(!remember)}
                className="rounded border-orange-300 text-orange-400 focus:ring-orange-400 "
              />
              <span>Remember me</span>
            </label>
            <button
              type="button"
              className="text-orange-500 hover:underline"
              onClick={() => alert("Forgot password flow")}
            >
              Forgot password?
            </button>
          </div>
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition"
          >
            Log in
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-orange-600">
          Not a member?{" "}
          <Link
            to={"signIn"}
            className="text-orange-500 hover:underline"
            onClick={onClose}
          >
            Click here for signIn
          </Link>
        </p>
      </div>
    </div>
  )
}


