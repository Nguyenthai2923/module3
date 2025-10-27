import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { apiGet, formatPrice } from '../api';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await apiGet(`/products/${id}`);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally { setLoading(false); }
    })();
  }, [id]);

  if (loading) return <div>Đang tải...</div>;
  if (error) return <div className="text-danger">Lỗi: {error}</div>;
  if (!product) return <div>Không tìm thấy sản phẩm.</div>;

  return (
    <div className="card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5>Chi tiết sản phẩm</h5>
        <div>
          <Link to="/" className="btn btn-outline-secondary btn-sm me-2">Quay lại</Link>
          <Link to={`/products/${product.id}/edit`} className="btn btn-primary btn-sm">Sửa</Link>
        </div>
      </div>
      <div className="card-body">
        <dl className="row">
          <dt className="col-sm-3">Tên</dt>
          <dd className="col-sm-9">{product.title}</dd>

          <dt className="col-sm-3">Mô tả</dt>
          <dd className="col-sm-9">{product.description}</dd>

          <dt className="col-sm-3">Giá</dt>
          <dd className="col-sm-9">{formatPrice(product.price)}</dd>
        </dl>
      </div>
    </div>
  );
}
