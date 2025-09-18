// App.tsx
import React from 'react';

function App() {
  return (
    <div>
      {/* Container chính */}
      <div>
        {/* Tiêu đề */}
        <h1>Quản lý bài viết</h1>

        {/* Thanh công cụ */}
        <div>
          <div>
            <input type="text" placeholder="Nhập từ khóa tìm kiếm" />
            <select>
              <option>Lọc bài viết</option>
              <option>Đã xuất bản</option>
              <option>Bản nháp</option>
            </select>
          </div>
          <button>Thêm mới bài viết</button>
        </div>

        {/* Bảng */}
        <table>
          <thead>
            <tr>
              <th>STT</th>
              <th>Tiêu đề</th>
              <th>Hình ảnh</th>
              <th>Ngày viết</th>
              <th>Trạng thái</th>
              <th>Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {/* Hàng 1 */}
            <tr>
              <td>1</td>
              <td>State trong React.js</td>
              <td>
                <div>��</div>
              </td>
              <td>04/01/2024</td>
              <td>
                <span>Đã xuất bản</span>
              </td>
              <td>
                <button>Xem</button>
                <button>Sửa</button>
                <button>Xóa</button>
              </td>
            </tr>

            {/* Hàng 2 */}
            <tr>
              <td>2</td>
              <td>Tổng quan về ReactJS</td>
              <td>
                <div>⚛️</div>
              </td>
              <td>03/03/2024</td>
              <td>
                <span>Đã xuất bản</span>
              </td>
              <td>
                <button>Xem</button>
                <button>Sửa</button>
                <button>Xóa</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;