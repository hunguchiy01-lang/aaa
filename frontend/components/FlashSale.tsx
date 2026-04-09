'use client';
import { useState, useEffect } from 'react';

export default function FlashSale() {
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div style={{ background: '#FF6A00', padding: '15px 0', color: 'white' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 800 }}>⚡ FLASH SALE ĐANG DIỄN RA</h2>
        <div style={{ background: 'black', padding: '5px 15px', borderRadius: '8px', fontSize: '1.5rem', fontWeight: 800 }}>
          {formatTime(timeLeft)}
        </div>
      </div>
    </div>
  );
}
