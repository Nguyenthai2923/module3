import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiGet, apiDelete, formatPrice } from '../api';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function load() {
    try {
      setLoading(true);
      const data = await apiGet('/products');
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const navigate = useNavigate();

  async function handleDelete(id, name) {
    const ok = window.confirm(`Xác nhận xóa sản phẩm \"${name}\" ?`);
    if (!ok) return;
    try {
      await apiDelete(`/products/${id}`);
      load();
    } catch (err) {
      alert('Xóa thất bại: ' + err.message);
    }
  }

  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <span>Danh sách sản phẩm</span>
        <Link to="/products/new" className="btn btn-success btn-sm">Thêm mới</Link>
      </div>
      <div className="card-body">
        {loading ? (
          <div>Đang tải...</div>
        ) : error ? (
          <div className="text-danger">Lỗi: {error}</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <thead className="table-light">
                <tr>
                  <th style={{width: '60px'}}>#</th>
                  <th>Tên sản phẩm</th>
                  <th>Mô tả</th>
                  <th style={{width: '140px'}}>Giá</th>
                  <th style={{width: '150px'}}>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr><td colSpan={5} className="text-center">Không có sản phẩm.</td></tr>
                ) : products.map((p, idx) => (
                  <tr key={p.id ?? idx}>
                    <td>{idx + 1}</td>
                    <td><Link to={`/products/${p.id}`}>{p.title}</Link></td>
                    <td>{p.description}</td>
                    <td>{formatPrice(p.price)}</td>
                    <td>
                      <button className="btn btn-danger btn-sm me-2" onClick={() => handleDelete(p.id, p.title)}>Xóa</button>
                      <button className="btn btn-primary btn-sm" onClick={() => navigate(`/products/${p.id}/edit`)}>Sửa</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}