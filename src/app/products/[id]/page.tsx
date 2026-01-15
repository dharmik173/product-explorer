'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';

// local imports
import { getProduct } from '@/lib/api';
import { Product } from '@/types/product';
import { useFavorites } from '@/hooks/useFavorites';
import { Spinner } from '@/components/Spinner';

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    if (!params.id) return;
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const data = await getProduct(params.id);
        setProduct(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [params.id]);

  if (loading) return <Spinner />;
  if (error) return <div className="text-red-500 text-center">Error: {error.message}</div>;
  if (!product) return <div className="text-center">Product not found.</div>;

  const isFavorite = favorites.includes(product.id);

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative h-96">
          <Image
            src={product.image}
            alt={product.title}
            layout="fill"
            objectFit="contain"
            className="bg-white rounded-lg p-8"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-2 dark:text-white">{product.title}</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{product.category}</p>
          <p className="text-gray-800 dark:text-gray-200 mb-4">{product.description}</p>
          <p className="text-3xl font-bold mb-4 dark:text-white">${product.price.toFixed(2)}</p>
          <button
            onClick={() => toggleFavorite(product.id)}
            className="flex items-center justify-center gap-2 w-full max-w-xs p-3 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            <Heart className={`h-6 w-6 ${isFavorite ? 'text-red-500 fill-current' : 'text-white'}`} />
            {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        </div>
      </div>
    </main>
  );
}
