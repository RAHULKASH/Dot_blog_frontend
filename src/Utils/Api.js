// src/api/axios.js
import axios from "axios";

const api_path=import.meta.env.VITE_API_PATH;;

export const Api = axios.create({
  baseURL: api_path // your backend URL
});

// Attach token to every request if exists
Api.interceptors.request.use((config) => {
  const token=localStorage.getItem("token") || null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

