import { Product } from '../types';

const BASE_URL = 'https://fakestoreapi.com';

export class ApiService {
  static async getAllProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${BASE_URL}/products`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Validate that the response is an array of products
      if (!Array.isArray(data)) {
        throw new Error('Invalid response format: expected array');
      }
      
      return data as Product[];
    } catch (error) {
      console.error('Error fetching products:', error);
      throw new Error(
        error instanceof Error 
          ? `Failed to fetch products: ${error.message}`
          : 'Failed to fetch products: Unknown error'
      );
    }
  }

  static async getProduct(id: number): Promise<Product> {
    try {
      const response = await fetch(`${BASE_URL}/products/${id}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      // Basic validation of product structure
      if (!data || typeof data.id !== 'number') {
        throw new Error('Invalid product data received');
      }
      
      return data as Product;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw new Error(
        error instanceof Error 
          ? `Failed to fetch product: ${error.message}`
          : 'Failed to fetch product: Unknown error'
      );
    }
  }
}