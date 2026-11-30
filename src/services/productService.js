// src/services/productService.js
import axios from 'axios';

const BASE_URL = 'https://dummyjson.com/products';

// Ambil semua produk dari API publik
export const getProducts = async () => {
  const response = await axios.get(`${BASE_URL}?limit=100`);
  return response.data.products;
};

// Ambil detail 1 produk berdasarkan ID (untuk Dynamic Route)
export const getProductById = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};