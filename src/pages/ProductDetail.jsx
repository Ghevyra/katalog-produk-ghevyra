// src/pages/ProductDetail.jsx
import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ProductContext } from '../context/ProductContext';
import { getProductById } from '../services/productService';
import { ArrowLeft, Tag, DollarSign, Layers } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { localProducts } = useContext(ProductContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);

        // 1. Cek dulu apakah produknya ada di data lokal (produk buatanmu sendiri)
        const foundLocal = localProducts.find((p) => String(p.id) === String(id));
        if (foundLocal) {
          setProduct(foundLocal);
          setLoading(false);
          return;
        }

        // 2. Jika tidak ada di lokal, ambil dari API server eksternal
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Gagal memuat detail produk.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id, localProducts]);

  if (loading) {
    return <div className="page-container" style={{ textAlign: 'center', fontWeight: 700 }}>⏳ Memuat detail produk...</div>;
  }

  if (error || !product) {
    return (
      <div className="page-container" style={{ textAlign: 'center' }}>
        <div className="card-box" style={{ maxWidth: '500px', margin: '2rem auto' }}>
          <p style={{ fontWeight: 700, marginBottom: '1rem', color: '#D94E70' }}>❌ Produk tidak ditemukan.</p>
          <button onClick={() => navigate('/products')} className="btn-primary" style={{ margin: '0 auto' }}>
            <ArrowLeft size={16} /> Kembali ke Katalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ maxWidth: '800px' }}>
      <button 
        onClick={() => navigate('/products')} 
        style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '1.5rem' }}
      >
        <ArrowLeft size={16} /> Kembali ke Katalog
      </button>

      <div className="card-box" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center' }}>
        <div style={{ background: 'var(--bg-main)', border: '2px solid var(--border-color)', borderRadius: '14px', overflow: 'hidden', height: '280px' }}>
          <img 
            src={product.thumbnail || product.images?.[0] || 'https://placehold.co/400x300/FAF7F2/1E1E24?text=Produk'} 
            alt={product.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div>
          <span className="category-tag"><Tag size={12} style={{ verticalAlign: 'middle' }} /> {product.category}</span>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, margin: '0.5rem 0 1rem' }}>{product.title}</h1>
          <p style={{ fontSize: '1.4rem', fontWeight: 800, color: '#D94E70', marginBottom: '1rem' }}>
            $ {Number(product.price).toLocaleString()}
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            {product.description || 'Produk berkualitas pilihan dengan standar terbaik.'}
          </p>
          <button onClick={() => alert('Berhasil memesan / melihat produk!')} className="btn-primary" style={{ width: '100%' }}>
            Beli Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}