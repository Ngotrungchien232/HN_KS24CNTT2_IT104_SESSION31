import axios from "axios";
import { type Post } from "../types/Post";

const API_URL = "http://localhost:5000/post";

export const postService = {
  getAll: async (): Promise<Post[]> => {
    const res = await axios.get<Post[]>(API_URL);
    return res.data;
  }
};
