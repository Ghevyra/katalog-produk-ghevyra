// src/pages/Catalog.jsx
import { useState, useContext } from 'react';
import { useProducts } from '../hooks/useProducts';
import { ProductContext } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';

export default function Catalog() {
  const { products, loading, error } = useProducts();
  const { localProducts, deleteProduct } = useContext(ProductContext);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  if (loading) return <div className="page-container" style={{ textAlign: 'center', fontWeight: 700 }}>⏳ Memuat koleksi produk...</div>;
  if (error) return <div className="page-container" style={{ textAlign: 'center', color: 'red' }}>❌ {error}</div>;

  // Gabungkan produk lokal (dari form) dengan produk API
  const allProducts = [...localProducts, ...products];

  const categories = ['all', ...new Set(allProducts.map(p => p.category))];

  const filteredProducts = allProducts.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'name-asc') return a.title.localeCompare(b.title);
    return 0;
  });

  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = sortedProducts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="page-container">
      <h2 style={{ fontSize: '1.8rem', fontWeight: 800 }}>Katalog Produk</h2>

      <div className="filter-bar">
        <input
          type="text"
          className="input-modern"
          placeholder="🔍 Cari nama produk..."
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
        />

        <select
          className="select-modern"
          value={selectedCategory}
          onChange={(e) => { setSelectedCategory(e.target.value); setCurrentPage(1); }}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat.toUpperCase()}</option>
          ))}
        </select>

        <select
          className="select-modern"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Urutkan: Default</option>
          <option value="price-asc">Harga: Termurah</option>
          <option value="price-desc">Harga: Termahal</option>
          <option value="name-asc">Nama: A - Z</option>
        </select>
      </div>

      {currentProducts.length === 0 ? (
        <div className="card-box" style={{ textAlign: 'center', color: '#5C5C6D' }}>
          Produk yang kamu cari tidak ditemukan.
        </div>
      ) : (
        <div className="product-grid">
          {currentProducts.map(product => (
            <ProductCard key={product.id} product={product} onDelete={deleteProduct} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }, (_, index) => (
            <button
              key={index + 1}
              onClick={() => setCurrentPage(index + 1)}
              className={`page-btn ${currentPage === index + 1 ? 'active' : ''}`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}