// src/components/Navbar.jsx
import { Link } from 'react-router-dom';
import { ShoppingBag, PlusCircle, Grid, Home } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand" style={{ gap: '0.8rem' }}>
        <span style={{ background: '#FFD166', padding: '6px', borderRadius: '10px', border: '1.5px solid #1E1E24', display: 'flex' }}>
          <ShoppingBag size={22} />
        </span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: '1.2rem', fontWeight: 800, letterSpacing: '-0.02em' }}>E-Katalog</span>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#D94E70', letterSpacing: '0.02em' }}>
            by Ghevyra Nur Fadilah
          </span>
        </div>
      </Link>

      <div className="nav-links">
        <Link to="/" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Home size={16} /> Home
        </Link>
        <Link to="/products" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Grid size={16} /> Katalog
        </Link>
        <Link to="/add-product" className="btn-primary" style={{ padding: '0.45rem 1rem', fontSize: '0.9rem' }}>
          <PlusCircle size={16} /> Tambah Produk
        </Link>
      </div>
    </nav>
  );
}