import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { apiGet, apiPost, apiPut } from '../api';

export default function ProductForm({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(mode === 'edit');
  const [product, setProduct] = useState({ title: '', description: '', price: '' });
  const [error, setError] = useState(null);

  useEffect(() => {
    if (mode === 'edit') {
      (async () => {
        try {
          const data = await apiGet(`/products/${id}`);
          setProduct({ name: data.title || '', description: data.description || '', price: data.price ?? '' });
        } catch (err) {
          setError(err.message);
        } finally { setLoading(false); }
      })();
    }
  }, [mode, id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    if (!product.title.trim()) { setError('Tên sản phẩm không được để trống'); return; }
    if (product.price === '' || Number.isNaN(Number(product.price))) { setError('Giá phải là số hợp lệ'); return; }

    try {
      if (mode === 'create') {
        await apiPost('/products', { ...product, price: Number(product.price) });
        alert('Tạo sản phẩm thành công');
      } else {
        await apiPut(`/products/${id}`, { ...product, price: Number(product.price) });
        alert('Cập nhật thành công');
      }
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setProduct(prev => ({ ...prev, [name]: value }));
  }

  return (
    <div className="card">
      <div className="card-header">
        <h5>{mode === 'create' ? 'Thêm sản phẩm mới' : 'Cập nhật sản phẩm'}</h5>
      </div>
      <div className="card-body">
        {loading ? (
          <div>Đang tải...</div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="mb-3">
              <label className="form-label">Tên sản phẩm</label>
              <input name="title" value={product.title} onChange={handleChange} className="form-control" />
            </div>
            <div className="mb-3">
              <label className="form-label">Mô tả</label>
              <textarea name="description" value={product.description} onChange={handleChange} className="form-control" rows={3} />
            </div>
            <div className="mb-3">
              <label className="form-label">Giá</label>
              <input name="price" value={product.price} onChange={handleChange} className="form-control" />
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">Lưu</button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Hủy</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
