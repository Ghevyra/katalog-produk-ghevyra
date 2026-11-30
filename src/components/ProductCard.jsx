// src/components/ProductCard.jsx
import { Link } from 'react-router-dom';
import { Eye, Trash2 } from 'lucide-react';

export default function ProductCard({ product, onDelete }) {
  // Cek apakah ini produk lokal (id-nya diawali dengan 'local-')
  const isLocal = String(product.id).startsWith('local-');

  return (
    <div className="product-card">
      <div>
        <div className="product-img-wrapper">
          <img
            src={product.thumbnail || product.images?.[0] || 'https://placehold.co/400x300/FAF7F2/1E1E24?text=Produk+Baru'}
            alt={product.title}
            className="product-img"
          />
        </div>
        <span className="category-tag">{product.category}</span>
        <h3 className="product-title">{product.title}</h3>
      </div>

      <div>
        <p className="product-price">$ {Number(product.price).toLocaleString()}</p>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <Link to={`/products/${product.id}`} className="btn-primary" style={{ flex: 1, padding: '0.5rem', fontSize: '0.85rem' }}>
            <Eye size={15} /> Detail
          </Link>

          {/* Tombol Hapus khusus produk lokal */}
          {isLocal && onDelete && (
            <button 
              onClick={() => onDelete(product.id)}
              style={{
                background: '#FF8BA7',
                border: '2px solid #1E1E24',
                borderRadius: '10px',
                padding: '0.5rem 0.75rem',
                cursor: 'pointer',
                boxShadow: '2px 2px 0px #1E1E24',
                display: 'flex',
                alignItem: 'center',
                justifyContent: 'center'
              }}
              title="Hapus Produk"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}