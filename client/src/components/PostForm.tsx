import React, { useEffect } from "react";
import { Modal, Form, Input, Select } from "antd";
import MDEditor from "@uiw/react-md-editor";
import { Post } from "../types/Post";

const { Item } = Form;
const { Option } = Select;

type Props = {
  visible: boolean;
  initialValues?: Post | null;
  onCancel: () => void;
  onSubmit: (payload: Omit<Post, "id">) => void;
};

export default function PostForm({
  visible,
  initialValues,
  onCancel,
  onSubmit,
}: Props) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      form.setFieldsValue({
        title: initialValues?.title ?? "",
        image: initialValues?.image ?? "",
        status: initialValues?.status ?? "Chưa xuất bản",
        content: initialValues?.content ?? "",
      });
    } else {
      form.resetFields();
    }
  }, [visible, initialValues, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      // ensure date current
      const payload: Omit<Post, "id"> = {
        title: values.title,
        image: values.image,
        status: values.status,
        content: values.content,
        date: new Date().toLocaleDateString("vi-VN"),
      };
      onSubmit(payload);
    } catch (err) {
      // validation error
    }
  };

  return (
    <Modal
      title={initialValues ? "Cập nhật bài viết" : "Thêm mới bài viết"}
      open={visible}
      onCancel={onCancel}
      onOk={handleOk}
      okText={initialValues ? "Cập nhật" : "Lưu"}
    >
      <Form form={form} layout="vertical">
        <Item
          label="Tiêu đề"
          name="title"
          rules={[{ required: true, message: "Nhập tiêu đề" }]}
        >
          <Input placeholder="Tiêu đề bài viết" />
        </Item>

        <Item
          label="Hình ảnh (URL)"
          name="image"
          rules={[{ required: true, message: "Nhập URL hình ảnh" }]}
        >
          <Input placeholder="https://..." />
        </Item>

        <Item label="Trạng thái" name="status">
          <Select>
            <Option value="Đã xuất bản">Đã xuất bản</Option>
            <Option value="Chưa xuất bản">Chưa xuất bản</Option>
          </Select>
        </Item>

        <Item
          label="Nội dung (Markdown)"
          name="content"
          rules={[{ required: true, message: "Nhập nội dung" }]}
        >
          <Form.Item noStyle shouldUpdate>
            {() => (
              <MDEditor
                value={form.getFieldValue("content") || ""}
                onChange={(val = "") => form.setFieldsValue({ content: val })}
                height={240}
              />
            )}
          </Form.Item>
        </Item>
      </Form>
    </Modal>
  );
}
