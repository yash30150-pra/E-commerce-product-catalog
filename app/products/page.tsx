import { supabase } from '@/lib/supabaseClient';
import ProductCard from '@/components/ProductCard';

export const dynamic = 'force-dynamic'; // ensure fresh data on each request

export default async function ProductsPage() {
  const { data: products, error } = await supabase.from('products').select('*');

  if (error) {
    console.error('Supabase error:', error);
    return <p className="text-red-500">Failed to load products.</p>;
  }

  if (!products || products.length === 0) {
    return <p className="text-center py-8">No products available.</p>;
  }

  return (
    <section className="p-4">
      <h1 className="text-3xl font-bold text-primary mb-6 text-center">
        Product Catalog
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
