import React from "react";
import { Table, Tag, Space, Button } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Post } from "../types/Post";

type Props = {
  posts: Post[];
  loading: boolean;
  onEdit: (p: Post) => void;
  onDelete: (id?: number) => void;
};

export default function PostTable({ posts, loading, onEdit, onDelete }: Props) {
  const columns: ColumnsType<Post> = [
    { title: "STT", dataIndex: "id", key: "id", width: 70 },
    { title: "Tiêu đề", dataIndex: "title", key: "title" },
    {
      title: "Hình ảnh",
      dataIndex: "image",
      key: "image",
      width: 90,
      render: (url: string) => <img src={url} alt="thumb" style={{ width: 50, height: 50, objectFit: "cover", borderRadius: 6 }} />,
    },
    { title: "Ngày viết", dataIndex: "date", key: "date", width: 120 },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      width: 140,
      render: (status: string) => <Tag color={status === "Đã xuất bản" ? "green" : "orange"}>{status}</Tag>,
    },
    {
      title: "Chức năng",
      key: "action",
      width: 160,
      render: (_: any, record: Post) => (
        <Space>
          <Button type="link" onClick={() => onEdit(record)}>
            Sửa
          </Button>
          <Button type="link" danger onClick={() => onDelete(record.id)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return <Table rowKey="id" columns={columns} dataSource={posts} loading={loading} pagination={{ pageSize: 5 }} />;
}
