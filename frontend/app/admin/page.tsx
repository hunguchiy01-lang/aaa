'use client';

const ADMIN_PRODUCTS = [
  { id: 1, name: "Ốp lưng iPhone 15", import_price: 50000, margin: 49000, supplier: "https://1688.com/item/123" },
  { id: 2, name: "Giá đỡ Laptop", import_price: 120000, margin: 130000, supplier: "https://1688.com/item/456" },
];

export default function AdminDashboard() {
  return (
    <div className="container" style={{ padding: '40px 0' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '30px' }}>Quản lý MUA ĐI ĐÃ</h1>
      
      <div style={{ background: '#1a1a1a', padding: '20px', borderRadius: '15px' }}>
        <h2 style={{ marginBottom: '20px' }}>📦 Quản lý Sản phẩm Dropshipping</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #333' }}>
              <th style={{ padding: '10px' }}>Tên sản phẩm</th>
              <th style={{ padding: '10px' }}>Giá nhập</th>
              <th style={{ padding: '10px' }}>Lợi nhuận</th>
              <th style={{ padding: '10px' }}>Giá bán</th>
              <th style={{ padding: '10px' }}>Link Supplier</th>
              <th style={{ padding: '10px' }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {ADMIN_PRODUCTS.map(p => (
              <tr key={p.id} style={{ borderBottom: '1px solid #222' }}>
                <td style={{ padding: '15px' }}>{p.name}</td>
                <td style={{ padding: '15px' }}>{p.import_price.toLocaleString()}₫</td>
                <td style={{ padding: '15px' }}>{p.margin.toLocaleString()}₫</td>
                <td style={{ padding: '15px', color: '#FF6A00', fontWeight: 'bold' }}>{(p.import_price + p.margin).toLocaleString()}₫</td>
                <td style={{ padding: '15px' }}>
                  <a href={p.supplier} target="_blank" style={{ color: '#aaa', fontSize: '0.8rem' }}>Check on 1688</a>
                </td>
                <td style={{ padding: '15px' }}>
                  <button className="btn-primary" style={{ padding: '5px 10px', fontSize: '0.7rem' }}>Sửa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '40px', background: '#1a1a1a', padding: '20px', borderRadius: '15px' }}>
        <h2>🛒 Đơn hàng mới</h2>
        <p style={{ color: '#666', marginTop: '10px' }}>Chưa có đơn hàng nào được nhận.</p>
      </div>
    </div>
  );
}
