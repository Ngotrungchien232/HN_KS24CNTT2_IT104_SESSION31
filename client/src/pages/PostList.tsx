import React, { useEffect, useState } from "react";
import { Table, Button, Input, Select, Modal, message } from "antd";
import PostForm from "../components/PostForm";
import type { ColumnsType } from "antd/es/table";
import { type Post } from "../types/Post";

const PostList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        setLoading(true);
        const qs = keyword.trim()
          ? `?title_like=${encodeURIComponent(keyword.trim())}`
          : "";
        const res = await fetch(`http://localhost:5000/post${qs}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setPosts(data);
      } catch (err: any) {
        if (err?.name !== "AbortError") {
          console.error("Error fetching posts:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    const t = setTimeout(fetchData, 300);
    return () => {
      controller.abort();
      clearTimeout(t);
    };
  }, [keyword]);

  const openConfirm = (record: Post) => {
    setSelectedPost(record);
    setConfirmOpen(true);
  };

  const handleCancel = () => {
    setConfirmOpen(false);
    setSelectedPost(null);
  };

  const handleConfirm = async () => {
    if (!selectedPost) return;
    const nextStatus =
      selectedPost.status === "Đã xuất bản" ? "Ngừng xuất bản" : "Đã xuất bản";

    try {
      await fetch(`http://localhost:5000/post/${selectedPost.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      setPosts((prev) =>
        prev.map((p) =>
          p.id === selectedPost.id ? { ...p, status: nextStatus } : p
        )
      );
    } catch (e) {
      console.error("Cập nhật trạng thái thất bại", e);
    } finally {
      handleCancel();
    }
  };

  const columns: ColumnsType<Post> = [
    {
      title: "STT",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "Tiêu đề",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Hình ảnh",
      dataIndex: "image",
      key: "image",
      render: (url: string) => <img src={url} alt="post" width={50} />,
    },
    {
      title: "Ngày viết",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) =>
        status === "Đã xuất bản" ? (
          <span style={{ color: "green" }}>{status}</span>
        ) : (
          <span style={{ color: "orange" }}>{status}</span>
        ),
    },
    {
      title: "Chức năng",
      key: "actions",
      render: (_: any, record: Post) => (
        <>
          <Button
            type="primary"
            size="small"
            style={{ marginRight: 8 }}
            onClick={() => {
              setEditingPost(record);
              setFormOpen(true);
            }}
          >
            Sửa
          </Button>
          <Button danger size="small" style={{ marginRight: 8 }}>
            Xóa
          </Button>
          <Button size="small" onClick={() => openConfirm(record)}>
            {record.status === "Đã xuất bản" ? "Chặn" : "Bỏ chặn"}
          </Button>
        </>
      ),
    },
  ];

  return (
    <div>
      {/* Thanh tìm kiếm + lọc (giữ giao diện, không có logic) */}
      <div style={{ display: "flex", marginBottom: 16, gap: 8 }}>
        <Input
          placeholder="Nhập từ khóa tìm kiếm"
          style={{ width: 260 }}
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          allowClear
        />
        <Select defaultValue="Tất cả" style={{ width: 150 }}>
          <Select.Option value="all">Tất cả</Select.Option>
          <Select.Option value="published">Đã xuất bản</Select.Option>
          <Select.Option value="draft">Chưa xuất bản</Select.Option>
        </Select>
        <Button type="primary" onClick={() => setFormOpen(true)}>
          Thêm mới bài viết
        </Button>
      </div>

      {/* Bảng dữ liệu */}
      <Table
        dataSource={posts}
        columns={columns}
        rowKey="id"
        pagination={false}
        loading={loading}
        locale={{
          emptyText: keyword ? "Không có kết quả tìm kiếm" : "Không có dữ liệu",
        }}
      />

      <Modal
        title="Xác nhận"
        open={confirmOpen}
        onOk={handleConfirm}
        onCancel={handleCancel}
        okText="Xác nhận"
        cancelText="Hủy"
      >
        <p>
          {selectedPost?.status === "Đã xuất bản"
            ? "Bạn có chắc chắn muốn ngừng xuất bản bài viết?"
            : "Bạn có chắc chắn muốn xuất bản lại bài viết?"}
        </p>
      </Modal>

      {/* Form thêm/sửa bài viết */}
      <PostForm
        visible={formOpen}
        initialValues={editingPost}
        onCancel={() => {
          setFormOpen(false);
          setEditingPost(null);
        }}
        onSubmit={async (payload) => {
          try {
            // validate tên không trùng
            const nameExists = posts.some(
              (p) =>
                p.title.trim().toLowerCase() ===
                  payload.title.trim().toLowerCase() &&
                (!editingPost || p.id !== editingPost.id)
            );
            if (nameExists) {
              message.warning("Tên bài viết không được phép trùng");
              return;
            }

            if (editingPost) {
              // update
              const res = await fetch(
                `http://localhost:5000/post/${editingPost.id}`,
                {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(payload),
                }
              );
              const updated = await res.json();
              setPosts((prev) =>
                prev.map((p) =>
                  p.id === updated.id ? { ...p, ...updated } : p
                )
              );
              message.success("Cập nhật bài viết thành công");
            } else {
              // create
              const res = await fetch("http://localhost:5000/post", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
              });
              const created = await res.json();
              setPosts((prev) => [created, ...prev]);
              message.success("Thêm bài viết thành công");
            }
            setFormOpen(false);
            setEditingPost(null);
          } catch (e) {
            message.error("Xử lý bài viết thất bại");
          }
        }}
      />
    </div>
  );
};

export default PostList;
