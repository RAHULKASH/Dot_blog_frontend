// src/context/AuthContext.jsx
import { createContext, useState ,useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import {Api} from "../Utils/Api";

import { toast } from "react-toastify";

export const AuthContext = createContext();

function getPayload(token) {
  try {
    return jwtDecode(token);
  } catch (err) {
    return null;
  }
}

export function AuthProvider({ children }) {


  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [userId,setUserId]=useState(null);
  const [user,setUser]=useState(null);
  const [isOpen, setIsOpen] = useState(false);


  useEffect(() => {
    if (token) {
      const payload = getPayload(token);
      if (payload && payload.exp * 1000 > Date.now()) {
        findUser(payload.id);
      }
    } else {
      setToken(null);
      setUserId(null);
      setUser(null);
    }
  }, [token]);


  // also persist token in localStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }, [token]);


  function findUser(id){
    Api.get(`/api/users/find/${id}`)
      .then((response)=>{
        setUser(response.data);
      })
      .catch((error)=>{
        toast.error("Error Occured");
      })
  }

  return (
    <AuthContext.Provider value={{ token , user ,isOpen , setIsOpen ,setToken , setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
