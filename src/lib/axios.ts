import axios from "axios";
import { getStoredAccessToken } from "./authToken";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

api.interceptors.request.use((config)=>{
  const token = getStoredAccessToken();
  if(token){
    config.headers.Authorization = `Bearer ${token}`
  }
  return config;
})
export default api;