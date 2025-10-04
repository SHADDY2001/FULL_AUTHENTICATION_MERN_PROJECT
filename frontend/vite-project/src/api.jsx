import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:7500/api",
  withCredentials: true, // allow cookies
});

export const signup = (formData) => API.post("/signup", formData);
export const signin = (formData) => API.post("/signin", formData);
export const logout = () => API.post("/logout");
