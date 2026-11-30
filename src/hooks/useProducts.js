// src/hooks/useProducts.js
import { useState, useEffect } from 'react';
import { getProducts } from '../services/productService';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError('Gagal memuat data produk dari server.');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  return { products, loading, error };
};