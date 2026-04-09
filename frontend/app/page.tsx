import FlashSale from '@/components/FlashSale'
import FomoPopups from '@/components/FomoPopups'

const SAMPLE_PRODUCTS = [
  { id: 1, name: "Ốp lưng iPhone 15 Pro Max Silicon", price: 99000, old_price: 150000, discount: 34, img: "https://picsum.photos/400/400?random=1", hot: true, viewing: 42 },
  { id: 2, name: "Giá đỡ Laptop nhôm cao cấp", price: 250000, old_price: 450000, discount: 44, img: "https://picsum.photos/400/400?random=2", hot: true, viewing: 15 },
  { id: 3, name: "Sạc nhanh GaN 65W 3 cổng", price: 450000, old_price: 750000, discount: 40, img: "https://picsum.photos/400/400?random=3", hot: true, viewing: 89 },
  { id: 4, name: "Sạc xe điện EV Portable 7kW", price: 5000000, old_price: 7000000, discount: 28, img: "https://picsum.photos/400/400?random=4", hot: false, viewing: 5 },
];

export default function Home() {
  return (
    <main>
      <FlashSale />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <span className="badge-hot">Trendy Gear 2026</span>
            <h1 style={{ marginTop: '20px' }}>THẤY LÀ THÍCH<br />CLICK LÀ MUA.</h1>
            <p style={{ color: '#aaa', fontSize: '1.2rem', marginBottom: '30px' }}>
              Trải nghiệm mua sắm công nghệ cực nhanh, giá cực hời. Dropshipping chính hãng từ 1688 & Taobao.
            </p>
            <button className="btn-primary">Mua ngay – Giảm 50%</button>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className="container" style={{ marginTop: '60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>MUA ĐI CHỜ CHI? 🔥</h2>
          <a href="#" style={{ color: '#FF6A00' }}>Xem tất cả</a>
        </div>

        <div className="product-grid">
          {SAMPLE_PRODUCTS.map(p => (
            <div key={p.id} className="product-card">
              <img src={p.img} alt={p.name} className="product-image" />
              {p.hot && <div style={{ position: 'absolute', top: '10px', left: '10px' }} className="badge-hot">HOT</div>}
              <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.7)', padding: '5px 10px', borderRadius: '5px', fontSize: '0.7rem' }}>
                👁️ {p.viewing} người đang xem
              </div>
              
              <div className="product-info">
                <p style={{ color: '#888', fontSize: '0.8rem', textTransform: 'uppercase' }}>Phụ kiện</p>
                <h3 style={{ fontSize: '1.1rem', margin: '5px 0', height: '2.5rem', overflow: 'hidden' }}>{p.name}</h3>
                
                <div className="price-container">
                  <span className="curr-price">{p.price.toLocaleString('vi-VN')}₫</span>
                  <span className="old-price">{p.old_price.toLocaleString('vi-VN')}₫</span>
                  <span style={{ color: '#FF0000', fontSize: '0.8rem', fontWeight: 'bold' }}>-{p.discount}%</span>
                </div>
                
                <p style={{ fontSize: '0.8rem', color: '#22C55E', marginBottom: '15px' }}>⚡ Chỉ còn 5 sản phẩm cuối cùng!</p>
                
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Thêm vào giỏ</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FomoPopups />
    </main>
  )
}
