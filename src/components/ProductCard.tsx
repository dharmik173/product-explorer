'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300">
      <Link href={`/products/${product.id}`}>
        <div className="relative h-60">
          <Image
            src={product.image}
            alt={product.title}
            layout="fill"
            objectFit="contain"
            className="p-4"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">{product.title}</h3>
          <p className="text-gray-600 dark:text-gray-300">{product.category}</p>
          <p className="text-xl font-bold text-gray-900 dark:text-white mt-2">${product.price.toFixed(2)}</p>
        </div>
      </Link>
      <button
        onClick={() => onToggleFavorite(product.id)}
        className="absolute top-2 right-2 p-2 rounded-full bg-white/50 backdrop-blur-sm"
      >
        <Heart className={`h-6 w-6 ${isFavorite ? 'text-red-500 fill-current' : 'text-gray-500'}`} />
      </button>
    </div>
  );
}
