import { BrowserRouter, Routes, Route } from "react-router-dom";
import PostList from "../pages/PostList";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Trang danh sách bài viết */}
        <Route path="/list-post" element={<PostList />} />

        {/* Có thể thêm các route khác sau này */}
        <Route path="*" element={<h2>404 - Page Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}
