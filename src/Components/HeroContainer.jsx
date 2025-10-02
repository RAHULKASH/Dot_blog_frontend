import { useContext } from "react";
import { motion } from "framer-motion";
import { useNavigate} from "react-router-dom";
import {AuthContext} from "../Pages/AuthProvider";


export const HeroContainer = () => {

  const{user,setIsOpen}=useContext(AuthContext);
  const navigate=useNavigate();

  function handleStart(){
    if(user){
      navigate("/popular");
    }else{
      setIsOpen(true);
    }
  }

  return (
    <div
      className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80')`,
      }}
    >
      {/* Overlay for brightness */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />

      {/* Animated Content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 text-center px-6"
      >
        <motion.h1
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1 }}
          className="text-4xl sm:text-6xl font-extrabold text-white drop-shadow-lg"
        >
          Welcome to <span className="text-orange-400">Dot Blog</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-lg sm:text-xl mt-4 text-gray-100 max-w-2xl mx-auto"
        >
          Discover stories, insights, and inspirations. A place where words come alive and creativity flows.
        </motion.p>

        <div onClick={handleStart}>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 200 }}
          className="mt-8 px-8 py-3 bg-orange-500 text-white rounded-full font-semibold shadow-lg hover:bg-orange-600"
        >
          Start Reading
        </motion.button>
        </div>
      </motion.div>

      {/* Floating animated shapes for decoration */}
      <motion.div
        className="absolute bottom-10 left-10 w-16 h-16 bg-orange-400/40 rounded-full blur-xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-20 right-20 w-24 h-24 bg-pink-400/30 rounded-full blur-xl"
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      />
    </div>
  );
};
