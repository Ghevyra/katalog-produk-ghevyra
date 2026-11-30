// src/context/ProductContext.jsx
import { createContext, useState } from 'react';

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [localProducts, setLocalProducts] = useState([
    {
      id: 'local-1',
      title: 'Contoh Produk Lokal',
      price: 150000,
      category: 'Smartphones',
      thumbnail: '',
      description: 'Produk contoh buatan lokal.'
    }
  ]);

  const addProduct = (newProduct) => {
    const productWithId = { ...newProduct, id: 'local-' + Date.now() };
    setLocalProducts((prev) => [productWithId, ...prev]);
  };

  const deleteProduct = (id) => {
    setLocalProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ localProducts, addProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
}