import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/api", // later env-configurable
  headers: { "Content-Type": "application/json" },
});
