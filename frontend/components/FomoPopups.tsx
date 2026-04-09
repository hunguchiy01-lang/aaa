'use client';
import { useState, useEffect } from 'react';

const names = ["Nguyễn H.", "Trần A.", "Lê B.", "Phạm C.", "Hoàng D.", "Vũ E."];
const products = ["Ốp lưng iPhone 15", "Giá đỡ Laptop", "Sạc GaN 65W", "Sạc EV Portable"];

export default function FomoPopups() {
  const [current, setCurrent] = useState<any>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const name = names[Math.floor(Math.random() * names.length)];
      const product = products[Math.floor(Math.random() * products.length)];
      const time = Math.floor(Math.random() * 10) + 1;
      
      setCurrent({ name, product, time });
      
      setTimeout(() => setCurrent(null), 5000);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  if (!current) return null;

  return (
    <div className="fomo-popup">
      <img src={`https://i.pravatar.cc/100?u=${current.name}`} alt="user" />
      <div>
        <p style={{ fontSize: '0.85rem' }}>
          <strong>{current.name}</strong> vừa mua <strong>{current.product}</strong>
        </p>
        <p style={{ fontSize: '0.7rem', color: '#666' }}>{current.time} phút trước</p>
      </div>
    </div>
  );
}
