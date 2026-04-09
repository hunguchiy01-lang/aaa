import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'MUA ĐI ĐÃ | Thấy là thích – Click là mua',
  description: 'Trang phụ kiện công nghệ hàng đầu Việt Nam',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body>
        <nav style={{ padding: '20px', borderBottom: '1px solid #333', background: '#0A0A0A', position: 'sticky', top: 0, zIndex: 1000 }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FF6A00' }}>MUA ĐI ĐÃ.</div>
            <div style={{ display: 'flex', gap: '20px' }}>
              <button className="btn-primary" style={{ padding: '8px 16px' }}>Giỏ hàng (0)</button>
            </div>
          </div>
        </nav>
        {children}
        <footer style={{ padding: '40px 0', borderTop: '1px solid #333', marginTop: '60px', textAlign: 'center' }}>
          <p>© 2026 MUA ĐI ĐÃ. Powered by AlphaRe Dropshipping System.</p>
        </footer>
      </body>
    </html>
  )
}
