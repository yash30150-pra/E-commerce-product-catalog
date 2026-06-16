import Image from 'next/image';
import { supabase } from '@/lib/supabaseClient';
import { useEffect, useState } from 'react';

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105 hover:shadow-2xl bg-white dark:bg-gray-800">
      <Image
        src={product.image_url}
        alt={product.name}
        width={400}
        height={300}
        className="object-cover w-full h-48"
        loading="lazy"
      />
      <div className="p-4">
        <h2 className="text-xl font-semibold text-primary mb-2">{product.name}</h2>
        <p className="text-sm text-foreground mb-2 line-clamp-2">{product.description}</p>
        <p className="text-lg font-bold text-accent">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}
