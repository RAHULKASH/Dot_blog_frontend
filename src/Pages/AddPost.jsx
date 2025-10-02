import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { Api } from "../Utils/Api";
import { toast } from "react-toastify";
import { AuthContext } from "./AuthProvider";

export const AddPost = () => {
  const { token, user, isOpen, setIsOpen } = useContext(AuthContext);

  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);
  const [addedTags, setAddedTags] = useState([]);
  const [showTagPopup, setShowTagPopup] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    categoryName: "",
    tags: [],
    content: "",
  });

  const navigate=useNavigate();

  // Load categories
  useEffect(() => {
    Api.get(`api/categories/findAll`).then((response) => {
      if (response.status === 200) {
        setCategories(response.data);
      } else {
        toast.error("Error " + response.data);
      }
    });
  }, []);

  // Load tags
  useEffect(() => {
    Api.get(`api/tags/findAll`)
    .then((response) => {
      if (response.status === 200) {
        setTags(response.data);
      } else {
        toast.error("Error " + response.data);
      }
    })
    .catch((error)=>{
       toast.error("Error:", error.response ? error.response.data : error.message);
    })
  }, []);

  // Load draft if available
  useEffect(() => {
    const savedDraft = localStorage.getItem("blogDraft");
    if (savedDraft) {
      const parsedDraft = JSON.parse(savedDraft);
      setFormData(parsedDraft);
      // Restore addedTags from tag IDs
      const restoredTags = tags.filter((t) =>
        parsedDraft.tags.includes(t.id)
      );
      setAddedTags(restoredTags);
    }
  }, [tags]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const toggleTag = (tag) => {
    if (addedTags.some((t) => t.id === tag.id)) {
      setAddedTags(addedTags.filter((t) => t.id !== tag.id));
    } else {
      setAddedTags([...addedTags, tag]);
    }
  };

  // Remove tag
  const handleRemoveTag = (tagId) => {
    const newTags = addedTags.filter((t) => t.id !== tagId);
    setAddedTags(newTags);
  };

  // Publish
  const handlePublish = (e) => {
    e.preventDefault();

    const Tags=addedTags.map(tags=>tags.name);

    const body = { ...formData,tagNames:Tags, author: user };

    Api.post(`api/posts/addPost`, body)
    .then((response) => {
      if (response.status === 200) {
        toast.success("Blog added successfully");
        localStorage.removeItem("blogDraft");
        navigate("/userBlogs")
      } else {
        toast.error("Error " + response.data);
      }
    })
    .catch((error)=>{
       toast.error("Error:", error.response ? error.response.data : error.message);
      });
  }

  const handleSaveDraft = () => {
    localStorage.setItem("blogDraft", JSON.stringify(formData));
    toast.info("Draft saved locally!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-orange-200 p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-orange-600 mb-6">Create New Blog</h2>

        <form onSubmit={handlePublish} className="space-y-5">
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter blog title"
              className="bg-gray-50 rounded-lg border border-gray-300 text-gray-900 text-sm focus:outline-none block w-full p-2.5 "
              required
            />
          </div>

          {/* Slug */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Slug</label>
            <input
              type="text"
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              placeholder="Enter blog slug (e.g., mastering-react-2025)"
              className="bg-gray-50 focus:outline-none border border-gray-300 text-gray-900 text-sm rounded-lg  block w-full p-2.5 "
              required
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Category</label>
            <select
              name="categoryName"
              value={formData.categoryName}
              onChange={handleChange}
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none block w-full p-2.5 "
              required
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

           {/* Tags */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Tags</label>
            <div className="flex flex-wrap gap-2 mb-3">
              {addedTags.map((tag) => (
                <div
                  key={tag.id}
                  className="flex items-center bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm"
                >
                  {tag.name}
                  <button
                    type="button"
                    className="ml-2 text-red-500 font-bold"
                    onClick={() => handleRemoveTag(tag.id)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowTagPopup(true)}
              className="px-2 py-1 text-sm m-2 text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              + Add Tags
            </button>
          </div>

          {/* Content */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Content</label>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your blog content here..."
              className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none block w-full p-2.5"
              rows="6"
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex sm:justify-between">
            <button
              type="button"
              onClick={handleSaveDraft}
              className="text-white bg-gradient-to-r from-pink-400 via-pink-500 to-pink-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-pink-300 dark:focus:ring-pink-800 shadow-lg shadow-pink-500/50 dark:shadow-lg dark:shadow-pink-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              Save as Draft
            </button>

            <button
              type="submit"
              className="text-white bg-gradient-to-r from-red-400 via-red-500 to-red-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 shadow-lg shadow-red-500/50 dark:shadow-lg dark:shadow-red-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              Publish Blog
            </button>
          </div>
        </form>
      </div>
      {showTagPopup && (
        <div className="fixed inset-0 flex items-center justify-center m-4  bg-opacity-20 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-96">
            <h3 className="text-lg font-bold mb-4">Select Tags</h3>
            <div className="flex flex-wrap gap-2 max-h-60 overflow-y-auto">
              {tags.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 rounded-full text-sm border ${
                    addedTags.some((t) => t.id === tag.id)
                      ? "bg-orange-500 text-white border-orange-500"
                      : "bg-gray-100 text-gray-700 border-gray-300"
                  }`}
                >
                  {tag.name}
                </button>
              ))}
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowTagPopup(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
