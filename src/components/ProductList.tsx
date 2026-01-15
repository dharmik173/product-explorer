'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Product } from '@/types/product';
import { getProducts } from '@/lib/api';
import { useFavorites } from '@/hooks/useFavorites';
import { ProductCard } from '@/components/ProductCard';
import { Spinner } from '@/components/Spinner';
import Link from 'next/link';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const { favorites, toggleFavorite } = useFavorites();
  const searchParams = useSearchParams();
  const showFavorites = searchParams.get('show') === 'favorites';

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === 'all' ? true : product.category === category
    )
    .filter((product) =>
      showFavorites ? favorites.includes(product.id) : true
    );

  const categories = ['all', ...Array.from(new Set(products.map((p) => p.category)))];

  if (loading) return <Spinner />;
  if (error) return <div className="text-red-500 text-center">Error: {error.message}</div>;

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full md:w-1/4 p-2 border rounded-md dark:bg-gray-800 dark:border-gray-700"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
        <Link
          href={showFavorites ? '/' : '?show=favorites'}
          className="w-full md:w-auto p-2 text-center text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          {showFavorites ? 'Show All' : 'Show Favorites'}
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.includes(product.id)}
            onToggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </main>
  );
}
