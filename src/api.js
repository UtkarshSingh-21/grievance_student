import axios from "axios";

export const API = axios.create({
  baseURL: "https://grievance-backend-buyt.onrender.com/api"
});