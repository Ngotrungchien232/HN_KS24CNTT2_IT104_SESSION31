export interface Post {
  id?: number; // optional khi tạo mới
  title: string;
  image: string;
  date: string;
  status: "Đã xuất bản" | "Chưa xuất bản" | "Ngừng xuất bản" | string;
  content: string;
}
