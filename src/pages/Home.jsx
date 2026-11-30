// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div style={{ padding: '0 5%' }}>
      <div className="hero-container">
        <div className="hero-badge">
          <Sparkles size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
          Koleksi Terkurasi 2026
        </div>
        <h1 className="hero-title">Selamat Datang di E-Katalog Produk</h1>
        <p className="hero-subtitle">
          Temukan berbagai produk pilihan terbaik dengan pencarian instan, filter kategori cerdas, dan tampilan yang nyaman.
        </p>
        <Link to="/products" className="btn-primary">
          Jelajahi Katalog <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}