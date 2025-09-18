import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5000/post", // json-server
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});

export default axiosClient;
