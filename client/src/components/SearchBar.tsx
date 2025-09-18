import React from "react";
import { Row, Col, Input, Select, Button } from "antd";

const { Search } = Input;
const { Option } = Select;

type Props = {
  onSearch: (q: string) => void;
  onFilterStatus: (s: string | null) => void;
  onAdd: () => void;
};

export default function SearchBar({ onSearch, onFilterStatus, onAdd }: Props) {
  return (
    <Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
      <Col xs={24} sm={12} md={10}>
        <Search placeholder="Nhập từ khóa tìm kiếm" allowClear onSearch={onSearch} enterButton />
      </Col>

      <Col xs={12} sm={6} md={6}>
        <Select
          style={{ width: "100%" }}
          placeholder="Lọc bài viết"
          allowClear
          onChange={(value) => onFilterStatus(value ?? null)}
        >
          <Option value="Đã xuất bản">Đã xuất bản</Option>
          <Option value="Chưa xuất bản">Chưa xuất bản</Option>
        </Select>
      </Col>

      <Col xs={12} sm={6} md={8} style={{ textAlign: "right" }}>
        <Button type="primary" onClick={onAdd}>
          Thêm mới bài viết
        </Button>
      </Col>
    </Row>
  );
}
