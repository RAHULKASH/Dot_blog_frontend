import React, { useState, useContext } from "react";
import { AuthContext } from "./AuthProvider";
import { Api } from "../Utils/Api";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const Profile = () => {
  const { token, user ,setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  // Extract user fields safely
  const {
    id,
    username = "Guest User",
    email = "guest@example.com",
    bio = "No bio available",
    profileImageUrl = "",
    postCount = 0,
    likeCount = 0,
    commentCount = 0,
    createdAt,
  } = user || {};

  // Local state for form
  const [formData, setFormData] = useState({
    username:user?user.username:"",
    email:user?user.email:"",
    bio:user?user.bio:"",
    profileImageUrl:user?user.profileImageUrl:"",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle update
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    let imageUrl = null;

    try {
      if (profileImage) {
        const data = new FormData();
        data.append("file", profileImage);
        data.append("upload_preset", uploadPreset);

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          {
            method: "POST",
            body: data,
          }
        );

        const result = await res.json();
        imageUrl = result.secure_url;
      }

      await saveUser(imageUrl);
    } catch (error) {
      console.error(error);
      toast.error("File not uploaded");
    } finally {
      setLoading(false);
    }
  };

  // Save user info
  const saveUser = async (imageUrl) => {
    const body = {
      id,
      username: formData.username,
      email: formData.email,
      bio: formData.bio,
      profileImageUrl: imageUrl || formData.profileImageUrl,
    };

    axios
      .post("/api/users/update", body, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        if (response.status === 200) {
          toast.success("Profile updated successfully!");
          setUser(response.data);
          setIsEditOpen(false);
        } else {
          toast.error(response.data || "Update failed");
        }
      })
      .catch((error) => {
        toast.error(error.response?.data || error.message);
      });
  };

  // Preview URL for image
  const previewUrl = profileImage
    ? URL.createObjectURL(profileImage)
    : formData.profileImageUrl;

  return (
    <div className="flex flex-col items-center justify-center">
      {/* Decorative background */}
      <div className="bg-orange-300 w-full h-72 relative"></div>
      <div className="bg-orange-50 w-full h-28 relative -skew-y-3 -top-16"></div>
      {/* Profile Card */}
      <div className="bg-white w-10/12 rounded-lg shadow-xl p-10 flex flex-col items-center relative -top-78">
        {/* Profile Image */}
        <div className="absolute -top-12">
          
          {profileImageUrl ? (
            <img
              src={profileImageUrl}
              alt="Profile"
              className="w-36 h-36 rounded-full border-4 border-white shadow-md object-cover"
            />
          ) : (
            <div className="w-36 h-36 rounded-full bg-gray-200 flex items-center justify-center border-4 border-white shadow-md text-5xl text-gray-500 font-semibold">
              {username?.[0] || "U"}
            </div>
          )}
        </div>

        <div className="flex flex-row max-[600px]:justify-center pt-16 md:pt-0 flex-wrap  justify-between gap-6 w-full">
          {/* Stats */}
          <div className="flex justify-center gap-4 lg:gap-8">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-800">
                {postCount}
              </h2>
              <p className="text-gray-500">Posts</p>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-800">
                {likeCount}
              </h2>
              <p className="text-gray-500">Likes</p>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-800">
                {commentCount}
              </h2>
              <p className="text-gray-500">Comments</p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setIsEditOpen(true)}
              className="text-white bg-gradient-to-br from-pink-500 to-orange-400 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-pink-200 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              Update
            </button>
          </div>
        </div>

        {/* Main Info */}
        <div className="mt-12 text-center">
          <h1 className="text-2xl font-bold text-gray-800">{username}</h1>
          <p className="text-gray-500 mt-1">{email}</p>
          <p className="text-gray-500">
            Joined on{" "}
            {createdAt ? new Date(createdAt).toLocaleDateString() : "N/A"}
          </p>
        </div>

        {/* Divider */}
        <hr className="w-full my-8 border-gray-200" />

        {/* Bio */}
        <p className="mt-6 text-center text-gray-600 leading-relaxed max-w-2xl">
          {bio ||
            "Full-Stack Developer with a strong focus on building scalable and user-friendly applications."}
        </p>
      </div>

      {/* 🧩 Update Modal */}
      {isEditOpen && (
        <div className="fixed inset-0 bg-opacity-20 backdrop-blur-md flex items-center justify-center z-50 p-4 ">
          <div className="bg-white rounded-xl shadow-lg grid grid-cols-1 md:grid-cols-2 max-w-4xl w-full overflow-hidden relative">
            {/* ❌ Close Button */}
            <button
              onClick={() => setIsEditOpen(false)}
              className="absolute top-3 right-3 hover:bg-orange-200 text-orange-600 rounded-full w-6 h-6 flex items-center justify-center"
            >
              ✕
            </button>

            {/* 🔸 Left Side: Preview */}
            <div className="max-md:hidden  bg-orange-100 p-8 flex flex-col items-center justify-between text-center">
              <div className="w-full flex flex-col items-center justify-center">
                {previewUrl ? (
                  <img
                    src={previewUrl}
                    alt="Profile Preview"
                    className="w-36 h-36 rounded-full object-cover mb-4 border-4 border-orange-300"
                  />
                ) : (
                  <div className="w-36 h-36 rounded-full bg-orange-300 flex items-center justify-center text-orange-700 text-4xl mb-4 font-bold">
                    {formData.username?.[0]?.toUpperCase() || "?"}
                  </div>
                )}
                <div className="mb-4 text-orange-700 text-sm">
                  <span className="text-orange-500 text-lg font-semibold">
                    {formData.username}
                  </span>
                  <br />
                  {formData.email}
                </div>
                <p className="italic text-orange-700 mb-4 text-sm max-w-xs">
                  {formData.bio || "Your bio will appear here..."}
                </p>
              </div>
              <p className="text-orange-600 text-xs">
                {new Date().toLocaleString()}
              </p>
            </div>

            {/* 🔸 Right Side: Update Form */}
            <div className="p-8 bg-white">
              <h2 className="text-2xl font-bold text-orange-700 mb-6 text-center">
                Update Profile
              </h2>

              <form onSubmit={handleUpdate} className="space-y-4">
                {/* Username */}
                <div>
                  <label className="block text-orange-600 mb-1 font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-400 text-orange-700"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-orange-600 mb-1 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-400 text-orange-700"
                    required
                  />
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-orange-600 mb-1 font-medium">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows="3"
                    className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-400 text-orange-700"
                  />
                </div>

                {/* Profile Image File */}
                <div>
                  <label className="block text-orange-600 mb-1 font-medium">
                    Profile Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setProfileImage(e.target.files[0])}
                    className="w-full p-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-orange-300 text-orange-400 text-sm"
                  />
                </div>

                {/* Buttons */}
                <div className="flex justify-end mt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-5 py-2 rounded-lg bg-orange-500 text-white hover:bg-orange-600 transition"
                  >
                    {loading ? "Updating..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
