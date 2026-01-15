import { Suspense } from 'react';
import ProductList from '@/components/ProductList';

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ProductList />
    </Suspense>
  );
}
