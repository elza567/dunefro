import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api/auth", // make sure your backend runs here
});

export default api;
