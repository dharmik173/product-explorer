import { Product } from '@/types/product';
import axios from 'axios';

export async function getProducts(): Promise<Product[]> {
  try {
    const response = await axios.get('https://fakestoreapi.com/products');
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch products');
  }
}

export async function getProduct(id: string): Promise<Product> {
  try {
    const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch product');
  }
}
