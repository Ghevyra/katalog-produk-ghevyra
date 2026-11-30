// src/pages/AddProduct.jsx
import { useState, useContext } from 'react';
import { ProductContext } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';
import { ImagePlus, ArrowLeft } from 'lucide-react';

export default function AddProduct() {
  const { addProduct } = useContext(ProductContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [thumbnail, setThumbnail] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Fungsi untuk membaca file gambar dari galeri perangkat
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnail(reader.result); // Mengubah gambar jadi kode Base64 agar langsung tampil
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || title.length < 3) {
      setErrorMsg('Nama produk wajib diisi, minimal 3 karakter.');
      return;
    }
    if (!price || Number(price) <= 0) {
      setErrorMsg('Harga harus lebih besar dari 0.');
      return;
    }

    addProduct({ 
      title, 
      price: Number(price), 
      category: category || 'Umum', 
      thumbnail: thumbnail || 'https://placehold.co/400x300/FAF7F2/1E1E24?text=Produk+Baru',
      description: 'Produk buatan lokal berkualitas tinggi.' 
    });

    alert('Produk berhasil ditambahkan!');
    navigate('/products');
  };

  return (
    <div className="page-container" style={{ maxWidth: '600px' }}>
      <button 
        onClick={() => navigate('/products')} 
        style={{ background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '1rem' }}
      >
        <ArrowLeft size={16} /> Kembali ke Katalog
      </button>

      <div className="card-box">
        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>Tambah Produk Baru</h2>
        <p style={{ color: '#5C5C6D', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
          Masukkan informasi produk dan pilih foto langsung dari galeri perangkatmu.
        </p>

        {errorMsg && (
          <div style={{ background: '#FF8BA7', padding: '0.75rem', borderRadius: '8px', border: '1.5px solid #1E1E24', fontWeight: 700, marginBottom: '1rem', fontSize: '0.9rem' }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}>Nama Produk</label>
            <input 
              type="text" 
              className="input-modern"
              style={{ width: '100%' }}
              placeholder="Contoh: Tas Selempang Estetik" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}>Harga ($ atau Rp)</label>
            <input 
              type="number" 
              className="input-modern"
              style={{ width: '100%' }}
              placeholder="Contoh: 150" 
              value={price} 
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}>Kategori</label>
            <input 
              type="text" 
              className="input-modern"
              style={{ width: '100%' }}
              placeholder="Contoh: Fashion / Accessories" 
              value={category} 
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}>Pilih Foto Produk dari Perangkat</label>
            <input 
              type="file" 
              accept="image/*"
              className="input-modern"
              style={{ width: '100%', padding: '0.5rem', backgroundColor: '#FFF' }}
              onChange={handleImageChange}
            />
            <span style={{ fontSize: '0.75rem', color: '#5C5C6D', marginTop: '0.3rem', display: 'block' }}>
              *Format yang didukung: JPG, PNG, WEBP.
            </span>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
            <ImagePlus size={18} /> Simpan Produk
          </button>
        </form>
      </div>
    </div>
  );
}